
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def calculate_lexical_similarity(student_answer, reference_answer):
    vectorizer = TfidfVectorizer()

    tfidf_matrix = vectorizer.fit_transform([
        student_answer,
        reference_answer
    ])

    similarity = cosine_similarity(
        tfidf_matrix[0:1],
        tfidf_matrix[1:2]
    )[0][0]

    return round(float(similarity), 4)
