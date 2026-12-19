// backend/src/routes/assessmentRoutes.js

const express = require("express");
const Question = require("../models/Question");
const crypto = require("crypto");
const Submission = require("../models/Submission");

const router = express.Router();

const DEFAULT_ASSESSMENT_QUESTION_COUNT = 3;

const getAssessmentQuestionCount = () => {
    const rawValue = process.env.ASSESSMENT_QUESTION_COUNT;
    const value = Number(rawValue);
    if (!Number.isSafeInteger(value) || value <= 0) {
        return DEFAULT_ASSESSMENT_QUESTION_COUNT;
    }
    return value;
};

router.get("/questions", async (req, res) => {
    try {
        const questionCount = getAssessmentQuestionCount();
        const projection = {
            _id: 1,
            question: 1,
            subject: 1,
            topic: 1,
            difficulty: 1,
            options: 1,
        };

        const questions = await Question.aggregate([
            { $sample: { size: questionCount } },
        ]).project(projection);

        res.set("Cache-Control", "no-store");
        res.status(200).json({
            success: true,
            data: questions,
            count: questions.length,
            message:
                questions.length === 1
                    ? "Retrieved 1 question for assessment"
                    : questions.length === 0
                        ? "No questions available"
                        : "Retrieved " + questions.length + " questions for assessment",
        });
    } catch (err) {
        console.error("Assessment fetch error:", err.message);
        res.set("Cache-Control", "no-store");
        res.status(500).json({
            success: false,
            error: "Database error while fetching assessment questions",
        });
    }
});

// Start a new assessment session
router.post("/start", async (req, res) => {
    try {
        const questionCount = getAssessmentQuestionCount();

        const questions = await Question.aggregate([
            { $sample: { size: questionCount } },
            {
                $project: {
                    _id: 1,
                    question: 1,
                    subject: 1,
                    topic: 1,
                    difficulty: 1,
                    options: 1,
                },
            },
        ]);

        if (questions.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No questions available",
            });
        }

        const assessmentToken = crypto.randomBytes(32).toString("hex");

        const submission = await Submission.create({
            assessmentToken,
            questionIds: questions.map((question) => question._id),
            answers: questions.map((question) => ({
                questionId: question._id,
                selectedOption: "",
                explanation: "",
            })),
            expiresAt: new Date(Date.now() + 60 * 60 * 1000),
        });

        res.status(201).json({
            success: true,
            assessmentToken: submission.assessmentToken,
            questions,
            answers: submission.answers,
        });
    } catch (error) {
        console.error("Assessment start error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to start assessment",
        });
    }
});


// Retrieve an existing assessment session
router.get("/session/:token", async (req, res) => {
    try {
        const submission = await Submission.findOne({
            assessmentToken: req.params.token,
            expiresAt: { $gt: new Date() },
        });

        if (!submission) {
            return res.status(404).json({
                success: false,
                message: "Assessment session not found or expired",
            });
        }

        const fetchedQuestions = await Question.find({
            _id: { $in: submission.questionIds },
        }).select(
            "_id question subject topic difficulty options"
        );

        const questionMap = new Map(
            fetchedQuestions.map((question) => [
                question._id.toString(),
                question,
            ])
        );

        const questions = submission.questionIds
            .map((id) => questionMap.get(id.toString()))
            .filter(Boolean);

        res.status(200).json({
            success: true,
            status: submission.status,
            questions,
            answers: submission.answers,
            result: submission.result,
        });
    } catch (error) {
        console.error("Session retrieval error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to retrieve assessment session",
        });
    }
});

// Save answers for an assessment session
router.patch("/session/:token/answers", async (req, res) => {
    try {
        const { answers } = req.body;

        if (!Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                message: "Invalid answers format",
            });
        }

        const submission = await Submission.findOne({
            assessmentToken: req.params.token,
            expiresAt: { $gt: new Date() },
            status: "in-progress",
        });

        if (!submission) {
            return res.status(404).json({
                success: false,
                message: "Assessment session not found, expired, or already submitted",
            });
        }

        const validQuestionIds = new Set(
            submission.questionIds.map((id) => id.toString())
        );

        const updatedAnswers = [];

        for (const answer of answers) {
            if (
                !answer.questionId ||
                !validQuestionIds.has(answer.questionId.toString()) ||
                typeof answer.selectedOption !== "string" ||
                typeof answer.explanation !== "string"
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid answer data",
                });
            }

            updatedAnswers.push({
                questionId: answer.questionId,
                selectedOption: answer.selectedOption,
                explanation: answer.explanation,
            });
        }

        submission.answers = updatedAnswers;
        await submission.save();

        res.status(200).json({
            success: true,
            message: "Answers saved successfully",
        });
    } catch (error) {
        console.error("Answer saving error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to save answers",
        });
    }
});

// Complete an assessment session
router.post("/session/:token/submit", async (req, res) => {
    try {
        const submission = await Submission.findOne({
            assessmentToken: req.params.token,
            expiresAt: { $gt: new Date() },
            status: "in-progress",
        });

        if (!submission) {
            return res.status(404).json({
                success: false,
                message: "Assessment session not found, expired, or already submitted",
            });
        }

        // Ensure every question has an answer and explanation
        const allAnswered = submission.questionIds.every((questionId) => {
            const answer = submission.answers.find(
                (item) => item.questionId.toString() === questionId.toString()
            );

            return (
                answer &&
                answer.selectedOption.trim() !== "" &&
                answer.explanation.trim() !== ""
            );
        });

        if (!allAnswered) {
            return res.status(400).json({
                success: false,
                message: "Please answer all questions before submitting",
            });
        }

        submission.status = "completed";

        // Evaluation will be added in the next milestone
        submission.result = {
            evaluationStatus: "pending",
            message: "Assessment submitted. AI evaluation is pending.",
        };

        await submission.save();

        res.status(200).json({
            success: true,
            message: "Assessment submitted successfully",
            status: submission.status,
            result: submission.result,
        });

    } catch (error) {
        console.error("Assessment submission error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to submit assessment",
        });
    }
});

// Exit an assessment session
router.delete("/session/:token/exit", async (req, res) => {
    try {
        const submission = await Submission.findOneAndDelete({
            assessmentToken: req.params.token,
            expiresAt: { $gt: new Date() },
            status: "in-progress",
        });

        if (!submission) {
            return res.status(404).json({
                success: false,
                message: "Active assessment session not found or already completed",
            });
        }

        res.status(200).json({
            success: true,
            message: "Assessment exited successfully",
        });

    } catch (error) {
        console.error("Assessment exit error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to exit assessment",
        });
    }
});

module.exports = router;
