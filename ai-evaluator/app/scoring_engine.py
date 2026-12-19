
def calculate_score(
    mcq_correct,
    concept_coverage,
    accuracy,
    misconception_handling
):
    """
    Calculate the final score out of 100.

    MCQ correctness:       20 marks
    Concept coverage:      40 marks
    Explanation accuracy:  25 marks
    Misconception handling:15 marks
    """

    # Keep AI ratings within the 0-100 range.
    concept_coverage = max(0, min(100, concept_coverage))
    accuracy = max(0, min(100, accuracy))
    misconception_handling = max(
        0,
        min(100, misconception_handling)
    )

    # Calculate marks for each component.
    mcq_marks = 20 if mcq_correct else 0

    concept_marks = (concept_coverage / 100) * 40

    accuracy_marks = (accuracy / 100) * 25

    misconception_marks = (
        misconception_handling / 100
    ) * 15

    # Calculate total score.
    total_score = (
        mcq_marks
        + concept_marks
        + accuracy_marks
        + misconception_marks
    )

    return {
        "mcq_marks": round(mcq_marks, 2),
        "concept_marks": round(concept_marks, 2),
        "accuracy_marks": round(accuracy_marks, 2),
        "misconception_marks": round(misconception_marks, 2),
        "total_score": round(total_score, 2)
    }
