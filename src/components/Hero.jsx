import "./Hero.css";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero">
      {/* Background blobs */}
      <div className="hero-blob blob-1" />
      <div className="hero-blob blob-2" />
      <div className="hero-blob blob-3" />

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Available for Internships & Projects
          </div>

          <h1 className="hero-name">
            Hi, I'm <span className="name-highlight">Jenil</span>
            <br />
            <span className="hero-last">Tailor</span>
          </h1>

          <p className="hero-role">
            <span className="role-tag">B.Tech IT Student</span>
            &nbsp;·&nbsp; Web Developer
          </p>

          <p className="hero-desc">
            3rd Year, 5th Semester student at{" "}
            <strong>Uka Tarsadia University</strong>, passionate about building
            beautiful, functional web experiences.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo("projects")}>
              View My Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn-outline" onClick={() => scrollTo("contact")}>
              Get in Touch
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">2+</span>
              <span className="stat-label">Projects Built</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">3+</span>
              <span className="stat-label">Technologies</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">5th</span>
              <span className="stat-label">Semester</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-wrapper">
            <div className="avatar-ring" />
            <div className="avatar-inner">
              <span className="avatar-initials">JT</span>
            </div>
            <div className="floating-chip chip-1">
              <span>🎬</span> Movie Booking
            </div>
            <div className="floating-chip chip-2">
              <span>✈️</span> Travel App
            </div>
            <div className="floating-chip chip-3">
              <span>💻</span> HTML · CSS · JS
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" onClick={() => scrollTo("about")}>
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
