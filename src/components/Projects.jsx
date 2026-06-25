import { useState } from "react";
import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "Online Movie Ticket Booking",
    emoji: "🎬",
    category: "Web App",
    desc:
      "A fully functional movie ticket booking website where users can browse movies, select seats, and book tickets seamlessly. Built with a clean UI and interactive features.",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "#e07a5f",
    features: ["Movie listing & browsing", "Seat selection system", "Ticket booking flow", "Responsive design"],
    status: "Completed",
  },
  {
    id: 2,
    title: "Travel Booking Website",
    emoji: "✈️",
    category: "Web App",
    desc:
      "A travel booking platform that allows users to explore destinations, view packages, and make bookings. Features a modern interface with smooth navigation.",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "#3d405b",
    features: ["Destination explorer", "Package listings", "Booking forms", "Interactive UI"],
    status: "Completed",
  },
];

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <span className="section-tag">Projects</span>
        <h2 className="section-title">What I've Built</h2>
        <p className="section-subtitle">
          Real-world projects that showcase my ability to build complete, functional web applications.
        </p>

        <div className="projects-grid">
          {projects.map((proj) => (
            <div
              className={`project-card ${active === proj.id ? "expanded" : ""}`}
              key={proj.id}
              style={{ "--proj-color": proj.color }}
            >
              <div className="proj-top">
                <div className="proj-icon-wrap">
                  <span className="proj-emoji">{proj.emoji}</span>
                </div>
                <span className="proj-category">{proj.category}</span>
                <span className="proj-status">{proj.status}</span>
              </div>

              <h3 className="proj-title">{proj.title}</h3>
              <p className="proj-desc">{proj.desc}</p>

              <div className="proj-tags">
                {proj.tags.map((t) => (
                  <span key={t} className="proj-tag">{t}</span>
                ))}
              </div>

              {active === proj.id && (
                <div className="proj-features">
                  <p className="features-label">Key Features</p>
                  <ul>
                    {proj.features.map((f, i) => (
                      <li key={i}>
                        <span className="feature-dot" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="proj-actions">
                <button
                  className="btn-outline proj-toggle"
                  onClick={() => setActive(active === proj.id ? null : proj.id)}
                >
                  {active === proj.id ? "Show Less ↑" : "View Details ↓"}
                </button>
              </div>
            </div>
          ))}

          {/* Coming soon card */}
          <div className="project-card coming-soon">
            <div className="cs-inner">
              <span className="cs-icon">🚀</span>
              <h3>More Projects Coming</h3>
              <p>Currently working on new ideas. Stay tuned!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
