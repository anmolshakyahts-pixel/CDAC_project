export default function AboutView({ welcomeTitle, welcomeMessage }) {
  return (
    <section className="about-welcome-section">
      <div className="about-welcome-card">
        <span className="welcome-badge">Skyline Airways</span>
        <h2>{welcomeTitle}</h2>
        <p className="about-welcome-text">{welcomeMessage}</p>
      </div>
    </section>
  );
}

