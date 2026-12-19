
from app.lexical_analysis import calculate_lexical_similarity
from app.semantic_analysis import calculate_similarity
from app.llm_evaluation import evaluate_answer
from app.scoring_engine import calculate_score


def evaluate_student_answer(
    student_answer,
    reference_explanation,
    key_concepts,
    misconceptions,
    mcq_correct
):
    # Step 1: Calculate lexical similarity.
    lexical_score = calculate_lexical_similarity(
        student_answer,
        reference_explanation
    )

    # Step 2: Calculate semantic similarity.
    semantic_score = calculate_similarity(
        student_answer,
        reference_explanation
    )

    # Step 3: Get AI evaluation from Groq.
    ai_result = evaluate_answer(
        student_answer,
        reference_explanation,
        key_concepts,
        misconceptions
    )

    # Step 4: Calculate final marks.
    score_result = calculate_score(
        mcq_correct=mcq_correct,
        concept_coverage=ai_result["concept_coverage"],
        accuracy=ai_result["accuracy"],
        misconception_handling=ai_result["misconception_handling"]
    )

    # Step 5: Combine all evaluation results.
    return {
        "lexical_similarity": lexical_score,
        "semantic_similarity": semantic_score,
        "accuracy": ai_result["accuracy"],
        "concept_coverage": ai_result["concept_coverage"],
        "misconception_handling": ai_result["misconception_handling"],
        "misconceptions_detected": ai_result["misconceptions_detected"],
        "additional_errors": ai_result["additional_errors"],
        "concepts_understood": ai_result["concepts_understood"],
        "missing_concepts": ai_result["missing_concepts"],
        "feedback": ai_result["feedback"],
        "mcq_correct": mcq_correct,
        "score_breakdown": score_result
    }
