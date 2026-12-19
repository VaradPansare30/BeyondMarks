
from app.lexical_analysis import calculate_lexical_similarity

student_answer = "Plants make their own food using sunlight."
reference_answer = "Plants use sunlight to prepare food through photosynthesis."

score = calculate_lexical_similarity(student_answer, reference_answer)

print("Lexical Similarity:", score)
