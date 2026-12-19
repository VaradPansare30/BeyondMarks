
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.evaluation_engine import evaluate_student_answer


app = FastAPI(
    title="BeyondMarks AI Evaluation API",
    description="AI-powered student answer evaluation service",
    version="1.0.0"
)


class EvaluationRequest(BaseModel):
    student_answer: str
    reference_explanation: str
    key_concepts: list[str]
    misconceptions: list[str]
    mcq_correct: bool


class EvaluationResponse(BaseModel):
    lexical_similarity: float
    semantic_similarity: float
    accuracy: int
    concept_coverage: int
    misconception_handling: int
    misconceptions_detected: list[str]
    additional_errors: list[str]
    concepts_understood: list[str]
    missing_concepts: list[str]
    feedback: str
    mcq_correct: bool
    score_breakdown: dict


@app.get("/")
def home():
    return {
        "message": "BeyondMarks AI Evaluation API is running!"
    }


@app.post(
    "/evaluate",
    response_model=EvaluationResponse
)
def evaluate(request: EvaluationRequest):

    try:
        result = evaluate_student_answer(
            student_answer=request.student_answer,
            reference_explanation=request.reference_explanation,
            key_concepts=request.key_concepts,
            misconceptions=request.misconceptions,
            mcq_correct=request.mcq_correct
        )

        return result

    except Exception as error:
        print("EVALUATION ERROR:", repr(error))

    raise HTTPException(
        status_code=500,
        detail="AI evaluation failed. Please try again."
    ) from error
