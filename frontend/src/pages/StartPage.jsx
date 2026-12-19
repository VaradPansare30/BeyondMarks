
function StartPage({ onStart }) {
  return (
    <main className="welcome-page">
      <nav className="welcome-nav">
        <h2 className="brand-name">BeyondMarks<span>.</span></h2>
        <span className="nav-label">Learn • Understand • Grow</span>
      </nav>

      <section className="welcome-content">
        <p className="welcome-tagline">
          A NEW WAY TO LOOK AT LEARNING
        </p>

        <h1>
          Go Beyond the
          <span> Right Answer.</span>
        </h1>

        <p className="welcome-description">
          Learning is more than just selecting the correct option.
          It's about understanding concepts, explaining your thoughts,
          and discovering how well you truly know something.
        </p>

        <p className="welcome-note">
          Think clearly. Explain freely. Understand deeply.
        </p>

        <button className="start-button" onClick={onStart}>
          Start Assessment →
        </button>

        <p className="welcome-footer">
          Your understanding matters more than memorisation.
        </p>
      </section>
    </main>
  );
}

export default StartPage;
