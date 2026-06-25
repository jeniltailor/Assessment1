import "./Skills.css";

const skills = [
  { name: "HTML", level: 90, icon: "🌐", color: "#e34c26" },
  { name: "CSS", level: 85, icon: "🎨", color: "#264de4" },
  { name: "JavaScript", level: 75, icon: "⚡", color: "#f7df1e" },
  { name: "React", level: 60, icon: "⚛️", color: "#61dafb" },
  { name: "Responsive Design", level: 85, icon: "📱", color: "#e07a5f" },
  { name: "Git & GitHub", level: 65, icon: "🔧", color: "#f05032" },
];

const tools = [
  { name: "VS Code", icon: "🖥️" },
  { name: "GitHub", icon: "🐙" },
  { name: "Chrome DevTools", icon: "🔍" },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="skills-header">
          <span className="section-tag">Skills</span>
          <h2 className="section-title">My Tech Stack</h2>
          <p className="section-subtitle">
            Technologies and tools I've worked with through coursework and personal projects.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div className="skill-card" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="skill-top">
                <div className="skill-icon-wrap" style={{ background: `${skill.color}18` }}>
                  <span className="skill-icon">{skill.icon}</span>
                </div>
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-pct">{skill.level}%</span>
                </div>
              </div>
              <div className="skill-bar-bg">
                <div
                  className="skill-bar-fill"
                  style={{
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="tools-section">
          <h3 className="tools-title">Tools I Use</h3>
          <div className="tools-grid">
            {tools.map((tool, i) => (
              <div className="tool-chip" key={i}>
                <span>{tool.icon}</span>
                {tool.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
