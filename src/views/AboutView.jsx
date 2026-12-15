import leadershipImg from "../assets/h.png";
import crewImg from "../assets/Gemini_Generated_Image.png";

export default function AboutView({
  welcomeTitle = "Welcome to Skyline Airways",
  welcomeMessage = "Welcome to Skyline Airways. We deliver a safe, comfortable, and hassle-free air travel experience by bringing together dependable flight operations, attentive service, and our SkyPass loyalty program so every journey feels smooth from booking to arrival.",
  onExploreFlights,
  onOpenRegister,
}) {
  const highlights = [
    {
      title: "Punctual & Reliable",
      desc: "On-time departures and transparent scheduling across domestic and international routes.",
    },
    {
      title: "SkyPass Rewards",
      desc: "Earn miles on every flight and unlock priority check-in, seat upgrades, and lounge access.",
    },
    {
      title: "Passenger-First Comfort",
      desc: "Spacious seating, straightforward booking, and responsive support from takeoff to landing.",
    },
  ];

  const stats = [
    { value: "45+", label: "Destinations" },
    { value: "120+", label: "Daily Flights" },
    { value: "2M+", label: "SkyPass Travelers" },
    { value: "24/7", label: "Travel Assistance" },
  ];

  return (
    <section id="about-section" className="about-welcome-section">
      <div className="about-welcome-card about-airline-card">
        <div className="about-top-intro">
          <span className="welcome-badge">{welcomeTitle}</span>
          <h2>Connecting Journeys With Confidence &amp; Care</h2>
          <p className="about-welcome-text">{welcomeMessage}</p>
        </div>

        <div className="about-stats-grid">
          {stats.map((item) => (
            <div key={item.label} className="about-stat-box">
              <strong className="about-stat-value">{item.value}</strong>
              <span className="about-stat-label">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="about-team-showcase">
          <div className="about-team-card">
            <div className="about-team-img-wrap">
              <img
                src={leadershipImg}
                alt="Skyline Airways Leadership and Management Team"
              />
              <span className="about-team-tag">Leadership &amp; Operations</span>
            </div>
            <div className="about-team-body">
              <h3>Driven by Experienced Leadership</h3>
              <p>
                Our operations and management team ensures every route, safety protocol,
                and passenger touchpoint runs with precision and care.
              </p>
            </div>
          </div>

          <div className="about-team-card">
            <div className="about-team-img-wrap">
              <img
                src={crewImg}
                alt="Skyline Airways Pilots and Cabin Crew"
              />
              <span className="about-team-tag">Flight &amp; Cabin Crew</span>
            </div>
            <div className="about-team-body">
              <h3>Hospitality in Every Mile</h3>
              <p>
                From seasoned captains to dedicated cabin specialists, our crew is trained
                to deliver a smooth, welcoming experience above the clouds.
              </p>
            </div>
          </div>
        </div>

        <div className="about-highlights-grid">
          {highlights.map((item) => (
            <div key={item.title} className="about-highlight-box">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="about-cta-row">
          <button
            type="button"
            className="search-submit-btn"
            onClick={onExploreFlights}
          >
            Search Flights
          </button>
          {onOpenRegister && (
            <button
              type="button"
              className="skypass-prev-btn about-secondary-btn"
              onClick={onOpenRegister}
            >
              Join SkyPass
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
