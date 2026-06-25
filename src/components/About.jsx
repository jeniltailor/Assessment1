import "./About.css";

const highlights = [
  { icon: "🎓", label: "University", value: "Uka Tarsadia University" },
  { icon: "📚", label: "Degree", value: "B.Tech Information Technology" },
  { icon: "📅", label: "Year / Sem", value: "3rd Year · 5th Semester" },
  { icon: "📍", label: "Location", value: "Gujarat, India" },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-container">
        <div className="about-text">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Turning Ideas into<br />Digital Experiences</h2>
          <p className="about-desc">
            I'm <strong>Jenil Tailor</strong>, a passionate web developer and B.Tech IT student. 
            I love crafting clean, user-friendly websites that solve real-world problems.
          </p>
          <p className="about-desc">
            From building a fully functional <strong>movie ticket booking system</strong> to a 
            <strong> travel booking platform</strong>, I enjoy taking projects from idea to 
            live product. I'm always curious, always learning.
          </p>
          <div className="about-tags">
            <span>HTML</span><span>CSS</span><span>JavaScript</span>
            <span>React</span><span>Problem Solving</span>
          </div>
        </div>

        <div className="about-cards">
          {highlights.map((h, i) => (
            <div className="highlight-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="card-icon">{h.icon}</span>
              <div>
                <p className="card-label">{h.label}</p>
                <p className="card-value">{h.value}</p>
              </div>
            </div>
          ))}

          <div className="about-quote">
            <p>"Code is not just syntax — it's creativity in structured form."</p>
          </div>
        </div>
      </div>
    </section>
  );
}
