
import os
import json

from groq import Groq
from dotenv import load_dotenv
from groq import (
    APIConnectionError,
    APITimeoutError,
    APIStatusError,
    RateLimitError
)

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError("GROQ_API_KEY is missing from the .env file.")

client = Groq(
    api_key=api_key,
    timeout=30.0,
    max_retries=2
)


REQUIRED_FIELDS = [
    "accuracy",
    "concept_coverage",
    "misconception_handling",
    "misconceptions_detected",
    "additional_errors",
    "concepts_understood",
    "missing_concepts",
    "feedback"
]


def validate_evaluation_result(result):

    if not isinstance(result, dict):
        raise ValueError("AI response must be a JSON object.")

    missing_fields = [
        field for field in REQUIRED_FIELDS
        if field not in result
    ]

    if missing_fields:
        raise ValueError(
            f"AI response is missing fields: {missing_fields}"
        )

    rating_fields = [
        "accuracy",
        "concept_coverage",
        "misconception_handling"
    ]

    for field in rating_fields:
        value = result[field]

        if not isinstance(value, int) or isinstance(value, bool):
            raise ValueError(f"{field} must be an integer.")

        if not 0 <= value <= 100:
            raise ValueError(f"{field} must be between 0 and 100.")

    list_fields = [
        "misconceptions_detected",
        "additional_errors",
        "concepts_understood",
        "missing_concepts"
    ]

    for field in list_fields:
        if not isinstance(result[field], list):
            raise ValueError(f"{field} must be a list.")

        if not all(isinstance(item, str) for item in result[field]):
            raise ValueError(f"Every item in {field} must be a string.")

    if not isinstance(result["feedback"], str):
        raise ValueError("feedback must be a string.")

    return result


def evaluate_answer(student_answer, reference_explanation, key_concepts, misconceptions):

    prompt = f"""
You are a careful educational evaluator assessing a student's
scientific understanding.

REFERENCE EXPLANATION:
{reference_explanation}

REQUIRED KEY CONCEPTS:
{key_concepts}

COMMON MISCONCEPTIONS:
{misconceptions}

STUDENT ANSWER:
{student_answer}

Evaluate the student's answer using the reference explanation,
required concepts, and established scientific knowledge.

Return ONLY valid JSON in this exact structure:

{{
    "accuracy": 0,
    "concept_coverage": 0,
    "misconception_handling": 0,
    "misconceptions_detected": [],
    "additional_errors": [],
    "concepts_understood": [],
    "missing_concepts": [],
    "feedback": ""
}}

EVALUATION RULES:

1. ACCURACY (0-100):
- Evaluate whether the student's scientific statements and reasoning
  are factually correct.
- Consider incorrect claims, contradictions and scientific errors.
- Give credit to correct explanations even when phrased differently.
- Do not confuse keyword matching with scientific correctness.

2. CONCEPT COVERAGE (0-100):
- Evaluate how many required key concepts the student has
  demonstrated an actual understanding of.
- A concept should only count as understood when the answer
  demonstrates its meaning or correct application.
- Identify concepts understood and concepts missing.
- Do not require the student to use the exact terminology
  from the reference explanation.

3. MISCONCEPTION HANDLING (0-100):
- Evaluate the presence and severity of incorrect scientific beliefs.
- Give a high score when the answer contains no meaningful
  misconceptions.
- Give a lower score when the student expresses incorrect beliefs.
- Do not penalize the student for not mentioning a misconception
  that is irrelevant to their answer.
- Do not treat an omitted concept as a misconception.

4. ERROR DETECTION:
- misconceptions_detected must contain only misconceptions from
  the supplied COMMON MISCONCEPTIONS list that the student
  actually expresses.
- additional_errors must identify other scientific errors,
  incorrect beliefs or contradictions expressed by the student
  that are NOT listed in COMMON MISCONCEPTIONS.
- The supplied misconception list is not exhaustive.
- Do not invent errors that are not present in the student's answer.
- Both fields must be empty lists when no such errors are found.

5. SCORING CONSISTENCY:
- Keep the three ratings conceptually distinct.
- Accuracy measures correctness of statements and reasoning.
- Concept coverage measures demonstration of required concepts.
- Misconception handling measures incorrect scientific beliefs.
- Avoid unnecessarily penalizing the same error multiple times.
- An incorrect MCQ answer is evaluated separately by the scoring
  engine. Do not consider the MCQ result here.

6. GENERAL:
- All three ratings must be integers between 0 and 100.
- Empty or irrelevant answers must receive appropriately low scores.
- Feedback must be constructive, specific and easy for a student
  to understand.
- Never assume understanding from keywords alone.
- Do not reward unsupported claims.
"""

    try:
        response = client.chat.completions.create(
            model=os.getenv("GROQ_MODEL", "openai/gpt-oss-20b"),
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are a careful science education evaluator. "
                        "Evaluate scientifically and return valid JSON only."
                    )
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.1,
            response_format={"type": "json_object"}
        )

        response_content = response.choices[0].message.content

        if not response_content:
            raise ValueError("AI returned an empty response.")

        result = json.loads(response_content)

        return validate_evaluation_result(result)

    except json.JSONDecodeError as error:
        raise ValueError("AI returned invalid JSON.") from error

    except (RateLimitError, APITimeoutError, APIConnectionError, APIStatusError) as error:
        raise RuntimeError(
            f"Groq API evaluation failed: {error}"
        ) from error
