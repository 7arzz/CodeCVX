import cvData from "../data/cvData";

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Background</span>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            Where I've worked and what I've done.
          </p>
        </div>

        <div className="experience-list">
          {cvData.experience.map((exp) => (
            <article className="exp-card" key={exp.company + exp.role}>
              <div>
                <div className="exp-role">{exp.role}</div>
                <div className="exp-company">{exp.company}</div>
              </div>
              <span className="exp-period">{exp.period}</span>
              <p className="exp-desc">{exp.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
