import cvData from "../data/cvData";

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Academic</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            My educational background and certifications.
          </p>
        </div>

        <div className="education-list">
          {cvData.education.map((edu, index) => (
            <article className="edu-card" key={index}>
              <div className="edu-info">
                <h3 className="edu-degree">{edu.degree}</h3>
                <div className="edu-school">{edu.school}</div>
                <span className="edu-period">{edu.period}</span>
              </div>
              <p className="edu-desc">{edu.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
