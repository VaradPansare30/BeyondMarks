function OptionSelection({ options, selectedOption, onSelect }) {
  return (
    <div className="options-container">
      {options.map((option, index) => (
        <button
          key={index}
          type="button"
          className={`option-button ${
            selectedOption === option ? "selected" : ""
          }`}
          onClick={() => onSelect(option)}
        >
          <span className="option-letter">
            {String.fromCharCode(65 + index)}
          </span>

          <span>{option}</span>
        </button>
      ))}
    </div>
  );
}

export default OptionSelection;