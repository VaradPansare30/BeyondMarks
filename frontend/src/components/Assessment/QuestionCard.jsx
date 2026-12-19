function QuestionCard({ question, questionNumber, totalQuestions }) {
  return (
    <section className="question-card">
      <div className="question-meta">
        <span>{question.subject}</span>
        <span>{question.topic}</span>
        <span>{question.difficulty}</span>
      </div>

      <p className="question-number">
        QUESTION {questionNumber} OF {totalQuestions}
      </p>

      <h2>{question.question}</h2>

      <p className="question-instruction">
        Select the correct option and explain your understanding.
      </p>
    </section>
  );
}

export default QuestionCard;