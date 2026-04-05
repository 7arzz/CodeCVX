import cvData from "../data/cvData";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of things I've built — from games to full-stack platforms.
          </p>
        </div>

        <div className="projects-grid">
          {cvData.projects.map((project, i) => (
            <article className="project-card" key={project.title}>
              <span className="project-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
              <a href={project.url} className="project-link" target="_blank" rel="noopener noreferrer">
                View Project →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
