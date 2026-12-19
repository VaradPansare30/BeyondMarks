function AssessmentNavigation({
  currentIndex,
  totalQuestions,
  onPrevious,
  onNext,
  onSubmit,
}) {
  return (
    <div className="assessment-navigation">
      <button
        type="button"
        className="previous-button"
        onClick={onPrevious}
        disabled={currentIndex === 0}
      >
        ← Previous
      </button>

      {currentIndex === totalQuestions - 1 ? (
        <button
          type="button"
          className="submit-button"
          onClick={onSubmit}
        >
          Submit Assessment
        </button>
      ) : (
        <button
          type="button"
          className="next-button"
          onClick={onNext}
        >
          Next Question →
        </button>
      )}
    </div>
  );
}

export default AssessmentNavigation;