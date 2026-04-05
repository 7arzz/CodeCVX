import cvData from "../data/cvData";

const categoryIcons = {
  Frontend: "🎨",
  Backend: "⚙️",
  Tools: "🛠️",
  Learning: "📚",
};

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Tech Stack</span>
          <h2 className="section-title">Skills &amp; Tools</h2>
          <p className="section-subtitle">
            Technologies I work with to bring ideas to life.
          </p>
        </div>

        <div className="skills-grid">
          {cvData.skills.map((group) => (
            <div className="skill-card" key={group.category}>
              <div className="skill-card-icon">
                {categoryIcons[group.category] ?? "💡"}
              </div>
              <div className="skill-card-cat">{group.category}</div>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
