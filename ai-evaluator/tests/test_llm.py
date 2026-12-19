from app.llm_evaluation import evaluate_answer

student_answer = """
Plants use sunlight, water and carbon dioxide to make glucose.
This process is called photosynthesis.
"""

reference_explanation = """
Photosynthesis is the process by which green plants use sunlight,
water and carbon dioxide to produce glucose and oxygen.
"""

key_concepts = [
    "sunlight",
    "water",
    "carbon dioxide",
    "glucose",
    "photosynthesis"
]

misconceptions = [
    "Plants obtain their food directly from soil."
]

result = evaluate_answer(
    student_answer,
    reference_explanation,
    key_concepts,
    misconceptions
)

print("Groq Evaluation Result:")
print(result)