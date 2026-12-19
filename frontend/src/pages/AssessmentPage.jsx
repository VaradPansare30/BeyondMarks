
import { useEffect, useState } from "react";
import api from "../services/api";

import QuestionCard from "../components/Assessment/QuestionCard";
import OptionSelection from "../components/Assessment/OptionSelection";
import ExplanationInput from "../components/Assessment/ExplanationInput";
import AssessmentNavigation from "../components/Assessment/AssessmentNavigation";
import ProgressIndicator from "../components/Assessment/ProgressIndicator";

function AssessmentPage({
    assessmentToken,
    onRetake,
    onExit,
    retakeLoading,
    retakeError,
}) {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(() => {
        return Number(
            localStorage.getItem(`currentQuestionIndex_${assessmentToken}`)
        ) || 0;
    });

    const [answers, setAnswers] = useState({});
    const [answersLoaded, setAnswersLoaded] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [validationMessage, setValidationMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [exiting, setExiting] = useState(false);
    const [exitError, setExitError] = useState("");

    // Restore the existing assessment session
    useEffect(() => {
        const fetchSession = async () => {
            try {
                const response = await api.get(
                    `/assessment/session/${assessmentToken}`
                );

                const session = response.data.data ?? response.data;

                setQuestions(session.questions || []);

                const restoredAnswers = {};

                (session.answers || []).forEach((answer) => {
                    restoredAnswers[answer.questionId] = {
                        selectedOption: answer.selectedOption || "",
                        explanation: answer.explanation || "",
                    };
                });

                setAnswers(restoredAnswers);

                const savedIndex = Number(
                    localStorage.getItem(
                        `currentQuestionIndex_${assessmentToken}`
                    )
                ) || 0;

                setCurrentIndex(
                    Math.min(
                        savedIndex,
                        Math.max(session.questions.length - 1, 0)
                    )
                );

                setSubmitted(session.status === "completed");
                setAnswersLoaded(true);
            } catch (err) {
                console.error("Failed to restore assessment session:", err);
                setError(
                    "Unable to restore your assessment session. It may have expired."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSession();
    }, [assessmentToken]);

    // Save current question number
    useEffect(() => {
        if (questions.length > 0) {
            localStorage.setItem(
                `currentQuestionIndex_${assessmentToken}`,
                currentIndex.toString()
            );
        }
    }, [currentIndex, questions, assessmentToken]);

    // Automatically save answers to MongoDB
    useEffect(() => {
        if (!answersLoaded || questions.length === 0 || submitted) {
            return;
        }

        const saveAnswers = async () => {
            const formattedAnswers = questions.map((question) => ({
                questionId: question._id,
                selectedOption:
                    answers[question._id]?.selectedOption || "",
                explanation:
                    answers[question._id]?.explanation || "",
            }));

            try {
                await api.patch(
                    `/assessment/session/${assessmentToken}/answers`,
                    { answers: formattedAnswers }
                );

                console.log("Answers saved successfully.");
            } catch (err) {
                console.error("Failed to save answers:", err);
            }
        };

        const timeoutId = setTimeout(saveAnswers, 500);

        return () => clearTimeout(timeoutId);
    }, [answers, answersLoaded, questions, assessmentToken, submitted]);

    const currentQuestion = questions[currentIndex];

    const currentAnswer = currentQuestion
        ? answers[currentQuestion._id] || {
            selectedOption: "",
            explanation: "",
        }
        : {};

    const updateAnswer = (field, value) => {
        setAnswers((previousAnswers) => ({
            ...previousAnswers,
            [currentQuestion._id]: {
                selectedOption:
                    previousAnswers[currentQuestion._id]?.selectedOption || "",
                explanation:
                    previousAnswers[currentQuestion._id]?.explanation || "",
                [field]: value,
            },
        }));

        setValidationMessage("");
    };

    const validateCurrentAnswer = () => {
        if (!currentAnswer.selectedOption) {
            setValidationMessage("Please select an option before continuing.");
            return false;
        }

        if (!currentAnswer.explanation.trim()) {
            setValidationMessage("Please explain your answer before continuing.");
            return false;
        }

        return true;
    };

    const handleNext = () => {
        if (!validateCurrentAnswer()) return;

        setCurrentIndex((index) => index + 1);
    };

    const handlePrevious = () => {
        setValidationMessage("");
        setCurrentIndex((index) => index - 1);
    };

    // Submit assessment
    const handleSubmit = async () => {
        if (!validateCurrentAnswer() || submitting) return;

        setSubmitting(true);
        setSubmitError("");

        const formattedAnswers = questions.map((question) => ({
            questionId: question._id,
            selectedOption:
                answers[question._id]?.selectedOption || "",
            explanation:
                answers[question._id]?.explanation || "",
        }));

        try {
            await api.patch(
                `/assessment/session/${assessmentToken}/answers`,
                { answers: formattedAnswers }
            );

            await api.post(
                `/assessment/session/${assessmentToken}/submit`
            );

            setSubmitted(true);
        } catch (err) {
            console.error("Assessment submission failed:", err);

            setSubmitError(
                err.response?.data?.message ||
                "Unable to submit assessment. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Exit assessment
    const handleExit = async () => {
        if (exiting) return;

        const confirmed = window.confirm(
            "Are you sure you want to exit the assessment? Your answers and progress will be permanently discarded."
        );

        if (!confirmed) return;

        try {
            setExiting(true);
            setExitError("");

            await api.delete(
                `/assessment/session/${assessmentToken}/exit`
            );

            localStorage.removeItem(
                `currentQuestionIndex_${assessmentToken}`
            );

            onExit();
        } catch (err) {
            console.error("Assessment exit failed:", err);

            setExitError(
                err.response?.data?.message ||
                "Unable to exit assessment. Please try again."
            );
        } finally {
            setExiting(false);
        }
    };

    if (loading) {
        return <main className="assessment-page">Loading assessment...</main>;
    }

    if (error) {
        return <main className="assessment-page">{error}</main>;
    }

    if (questions.length === 0) {
        return <main className="assessment-page">No questions available.</main>;
    }

    // Completed assessment screen
    if (submitted) {
        return (
            <main className="assessment-page">
                <header className="assessment-header">
                    <h2 className="brand-name">
                        BeyondMarks<span>.</span>
                    </h2>
                    <p>Learn • Understand • Grow</p>
                </header>

                <section className="submission-page">
                    <h1>Assessment Submitted!</h1>
                    <p>Your answers have been recorded successfully.</p>
                    <p>
                        AI evaluation will be available in the next development milestone.
                    </p>

                    <button
                        className="retake-button"
                        onClick={onRetake}
                        disabled={retakeLoading}
                    >
                        {retakeLoading
                            ? "Starting New Assessment..."
                            : "Retake Assessment"}
                    </button>

                    {retakeError && (
                        <p className="validation-message">{retakeError}</p>
                    )}
                </section>
            </main>
        );
    }

    // Active assessment screen
    return (
        <main className="assessment-page">
            <header className="assessment-header">
                <h2 className="brand-name">
                    BeyondMarks<span>.</span>
                </h2>

                <div className="assessment-header-actions">
                    <p>Learn • Understand • Grow</p>

                    <button
                        className="exit-button"
                        onClick={handleExit}
                        disabled={exiting}
                    >
                        {exiting ? "Exiting..." : "Exit Test"}
                    </button>
                </div>
            </header>

            <section className="assessment-content">
                {exitError && (
                    <p className="validation-message">{exitError}</p>
                )}

                <ProgressIndicator
                    currentIndex={currentIndex}
                    totalQuestions={questions.length}
                />

                <QuestionCard
                    question={currentQuestion}
                    questionNumber={currentIndex + 1}
                    totalQuestions={questions.length}
                />

                <OptionSelection
                    options={currentQuestion.options}
                    selectedOption={currentAnswer.selectedOption}
                    onSelect={(option) =>
                        updateAnswer("selectedOption", option)
                    }
                />

                <ExplanationInput
                    value={currentAnswer.explanation}
                    onChange={(value) =>
                        updateAnswer("explanation", value)
                    }
                />

                {validationMessage && (
                    <p className="validation-message">
                        {validationMessage}
                    </p>
                )}

                {submitError && (
                    <p className="validation-message">{submitError}</p>
                )}

                <AssessmentNavigation
                    currentIndex={currentIndex}
                    totalQuestions={questions.length}
                    onPrevious={handlePrevious}
                    onNext={handleNext}
                    onSubmit={handleSubmit}
                />
            </section>
        </main>
    );
}

export default AssessmentPage;
