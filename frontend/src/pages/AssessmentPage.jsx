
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
    const [result, setResult] = useState(null);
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
                setResult(session.result || null);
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

            const response = await api.post(
                `/assessment/session/${assessmentToken}/submit`
            );

            setResult(response.data.result);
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
        return (
            <main className="assessment-page">
                <header className="assessment-header">
                    <h2 className="brand-name">
                        BeyondMarks<span>.</span>
                    </h2>
                    <p>Learn • Understand • Grow</p>
                </header>

                <section className="session-error-card">
                    <div className="error-icon">!</div>

                    <h1>Assessment Session Expired</h1>

                    <p>
                        Your assessment session has expired.
                        Assessment sessions remain active for one hour.
                    </p>

                    <p>
                        Start a new assessment to continue learning.
                    </p>

                    <button
                        className="retake-button"
                        onClick={onExit}
                    >
                        Back to Home
                    </button>
                </section>
            </main>
        );
    }


    if (questions.length === 0) {
        return <main className="assessment-page">No questions available.</main>;
    }


    // Completed assessment screen

    if (submitted) {
        if (!result || result.evaluationStatus !== "completed") {
            return (
                <main className="assessment-page">
                    <header className="assessment-header">
                        <h2 className="brand-name">
                            BeyondMarks<span>.</span>
                        </h2>
                        <p>Learn • Understand • Grow</p>
                    </header>

                    <section className="session-error-card">
                        <h1>Evaluation Unavailable</h1>
                        <p>Your assessment was submitted, but its evaluation
                            results are not currently available.</p>
                        <button className="retake-button" onClick={onRetake}
                            disabled={retakeLoading}>
                            {retakeLoading ? "Starting..." : "Retake Assessment"}
                        </button>
                    </section>
                </main>
            );
        }

        const score = Number(result.totalScore || 0);
        const questionResults = result.questionResults || [];

        return (
            <main className="assessment-page results-layout">
                <header className="assessment-header">
                    <h2 className="brand-name">
                        BeyondMarks<span>.</span>
                    </h2>
                    <p>Learn • Understand • Grow</p>
                </header>

                <section className="results-container">
                    <div className="results-heading">
                        <div>
                            <span className="results-eyebrow">ASSESSMENT COMPLETE</span>
                            <h1>Your Learning Report</h1>
                            <p>Here's what your answers tell us about your understanding.</p>
                        </div>
                        <div className="score-summary">
                            <span>OVERALL SCORE</span>
                            <strong>{score.toFixed(2)}</strong>
                            <small>out of {result.maxScore || 100}</small>
                        </div>
                    </div>

                    <div className="performance-grid">
                        <div className="performance-card">
                            <span>Questions evaluated</span>
                            <strong>{questionResults.length}</strong>
                        </div>
                        <div className="performance-card">
                            <span>Correct MCQs</span>
                            <strong>
                                {questionResults.filter(
                                    item => item.evaluation.mcq_correct
                                ).length}/{questionResults.length}
                            </strong>
                        </div>
                        <div className="performance-card">
                            <span>Concepts identified</span>
                            <strong>
                                {questionResults.reduce(
                                    (total, item) =>
                                        total + (item.evaluation.concepts_understood?.length || 0),
                                    0
                                )}
                            </strong>
                        </div>
                    </div>

                    <div className="results-section-heading">
                        <h2>Question-wise Analysis</h2>
                        <p>Explore your understanding of each topic.</p>
                    </div>

                    <div className="question-results-list">
                        {questionResults.map((item, index) => {
                            const evaluation = item.evaluation;
                            const questionScore = Number(
                                evaluation.score_breakdown.total_score || 0
                            );

                            return (
                                <article className="result-card" key={item.questionId}>
                                    <div className="result-card-header">
                                        <div>
                                            <span className="question-label">
                                                QUESTION {index + 1}
                                            </span>
                                            <h3>{item.topic}</h3>
                                        </div>

                                        <div className="question-score">
                                            <strong>{questionScore.toFixed(1)}</strong>
                                            <span>/ 100</span>
                                        </div>
                                    </div>

                                    <div className="metric-group">
                                        <div className="metric">
                                            <div className="metric-label">
                                                <span>Answer accuracy</span>
                                                <strong>{evaluation.accuracy}%</strong>
                                            </div>
                                            <div className="metric-track">
                                                <div
                                                    className="metric-fill accuracy-fill"
                                                    style={{ width: `${evaluation.accuracy}%` }}
                                                />
                                            </div>
                                        </div>

                                        <div className="metric">
                                            <div className="metric-label">
                                                <span>Concept coverage</span>
                                                <strong>{evaluation.concept_coverage}%</strong>
                                            </div>
                                            <div className="metric-track">
                                                <div
                                                    className="metric-fill coverage-fill"
                                                    style={{ width: `${evaluation.concept_coverage}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="concept-grid">
                                        <div className="concept-panel understood-panel">
                                            <h4>✓ What you understood</h4>
                                            {evaluation.concepts_understood?.length ? (
                                                <ul>
                                                    {evaluation.concepts_understood.map(
                                                        (concept, i) => <li key={i}>{concept}</li>
                                                    )}
                                                </ul>
                                            ) : (
                                                <p>No concepts identified yet.</p>
                                            )}
                                        </div>

                                        <div className="concept-panel missing-panel">
                                            <h4>↗ Areas to improve</h4>
                                            {evaluation.missing_concepts?.length ? (
                                                <ul>
                                                    {evaluation.missing_concepts.map(
                                                        (concept, i) => <li key={i}>{concept}</li>
                                                    )}
                                                </ul>
                                            ) : (
                                                <p>No missing concepts identified.</p>
                                            )}
                                        </div>
                                    </div>

                                    {evaluation.misconceptions_detected?.length > 0 && (
                                        <div className="misconception-panel">
                                            <h4>Misconceptions detected</h4>
                                            <ul>
                                                {evaluation.misconceptions_detected.map(
                                                    (misconception, i) =>
                                                        <li key={i}>{misconception}</li>
                                                )}
                                            </ul>
                                        </div>
                                    )}

                                    <div className="feedback-panel">
                                        <h4>AI Feedback</h4>
                                        <p>{evaluation.feedback}</p>
                                    </div>

                                    <div className="mcq-status">
                                        <span>Multiple-choice answer</span>
                                        <strong className={
                                            evaluation.mcq_correct ? "correct-status" : "incorrect-status"
                                        }>
                                            {evaluation.mcq_correct ? "✓ Correct" : "✕ Incorrect"}
                                        </strong>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="results-footer">
                        <p>Keep learning. Every concept you improve takes you one step further.</p>

                        <button
                            className="retake-button"
                            onClick={onRetake}
                            disabled={retakeLoading}
                        >
                            {retakeLoading ? "Starting..." : "Take Another Assessment"}
                        </button>

                        {retakeError && (
                            <p className="validation-message">{retakeError}</p>
                        )}
                    </div>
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
