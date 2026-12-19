
from sentence_transformers import SentenceTransformer, util

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

model = None


def load_model():
    global model

    if model is None:
        model = SentenceTransformer(MODEL_NAME)

    return model


def calculate_similarity(student_answer, reference_answer):
    embedding_model = load_model()

    embeddings = embedding_model.encode(
        [student_answer, reference_answer],
        convert_to_tensor=True
    )

    similarity = util.cos_sim(
        embeddings[0],
        embeddings[1]
    )

    return round(float(similarity.item()), 4)
