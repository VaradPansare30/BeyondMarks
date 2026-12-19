function ExplanationInput({ value, onChange }) {
  return (
    <div className="explanation-container">
      <label htmlFor="answer-explanation">
        Explain your understanding
      </label>

      <p className="explanation-hint">
        Tell us why you selected this option. Use your own words.
      </p>

      <textarea
        id="answer-explanation"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Write your explanation here..."
        rows="5"
      />

      <p className="character-count">
        {value.length} characters
      </p>
    </div>
  );
}

export default ExplanationInput;