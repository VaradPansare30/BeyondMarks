
import { useEffect, useState } from "react";
import api from "../services/api";

import QuestionCard from "../components/Assessment/QuestionCard";
import OptionSelection from "../components/Assessment/OptionSelection";
import ExplanationInput from "../components/Assessment/ExplanationInput";
import AssessmentNavigation from "../components/Assessment/AssessmentNavigation";
import ProgressIndicator from "../components/Assessment/ProgressIndicator";

function AssessmentPage() {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [validationMessage, setValidationMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const response = await api.get("/assessment/questions");
                setQuestions(response.data.data);
            } catch (err) {
                console.error("Failed to fetch questions:", err);
                setError("Unable to load questions. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, []);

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

    const handleSubmit = () => {
        if (!validateCurrentAnswer()) return;

        setSubmitted(true);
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

    if (submitted) {
        return (
            <main className="assessment-page">
                <header className="assessment-header">
                    <h2 className="brand-name">BeyondMarks<span>.</span></h2>
                    <p>Learn • Understand • Grow</p>
                </header>

                <section className="submission-page">
                    <h1>Assessment Submitted!</h1>
                    <p>Your answers have been recorded for this session.</p>
                    <p>
                        AI evaluation will be available in the next development milestone.
                    </p>
                </section>
            </main>
        );
    }

    return (
        <main className="assessment-page">
            <header className="assessment-header">
                <h2 className="brand-name">BeyondMarks<span>.</span></h2>
                <p>Learn • Understand • Grow</p>
            </header>

            <section className="assessment-content">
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
                    onSelect={(option) => updateAnswer("selectedOption", option)}
                />

                <ExplanationInput
                    value={currentAnswer.explanation}
                    onChange={(value) => updateAnswer("explanation", value)}
                />

                {validationMessage && (
                    <p className="validation-message">{validationMessage}</p>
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
