export default function Hero({ sessionCount, trackCount }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-badge">
          <span className="pulse" />
          TechConnect Seattle 2026 — Live Now
        </div>
        <h1>Find Your Perfect <span>Sessions</span></h1>
        <p>AI-powered session recommendations matched to your role, skills, and schedule. Never miss what matters most.</p>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="number">{sessionCount}</div>
            <div className="label">Sessions</div>
          </div>
          <div className="hero-stat">
            <div className="number">{trackCount}</div>
            <div className="label">Tracks</div>
          </div>
          <div className="hero-stat">
            <div className="number">2</div>
            <div className="label">Days</div>
          </div>
          <div className="hero-stat">
            <div className="number">50+</div>
            <div className="label">Speakers</div>
          </div>
        </div>
      </div>
    </section>
  );
}
