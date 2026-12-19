function ProgressIndicator({ currentIndex, totalQuestions }) {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="progress-container">
      <div className="progress-details">
        <span>YOUR PROGRESS</span>
        <span>
          {currentIndex + 1} of {totalQuestions}
        </span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressIndicator;