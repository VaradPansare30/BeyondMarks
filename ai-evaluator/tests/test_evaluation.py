
from app.evaluation_engine import evaluate_student_answer


student_answer = """
Plants obtain their food directly from the soil.
Sunlight is not necessary for photosynthesis.
Plants absorb oxygen and convert it into carbon dioxide
to produce glucose.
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

mcq_correct = True


result = evaluate_student_answer(
    student_answer=student_answer,
    reference_explanation=reference_explanation,
    key_concepts=key_concepts,
    misconceptions=misconceptions,
    mcq_correct=mcq_correct
)

print("\nBEYONDMARKS - COMPLETE EVALUATION")
print("--------------------------------")

for key, value in result.items():
    print(f"{key}: {value}")
