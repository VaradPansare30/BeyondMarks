
from app.semantic_analysis import calculate_similarity

student_answer = "Plants make their own food using sunlight."
reference_answer = "Plants use sunlight to prepare food through photosynthesis."

score = calculate_similarity(student_answer, reference_answer)

print("Semantic Similarity:", score)
