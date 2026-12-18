// backend/src/routes/assessmentRoutes.js

const express = require("express");
const Question = require("../models/Question");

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

module.exports = router;
