import cvData from "../data/cvData";

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="about">
      {/* Animated background orbs */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="hero-content">
        {/* Status badge */}
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Available for opportunities
        </div>

        {/* Avatar */}
        <div className="hero-avatar">
          <img src={cvData.avatar} alt={cvData.name} />
        </div>

        {/* Name & role */}
        <h1>
          <span className="hero-greeting">Hey there, I'm</span>
          <span className="hero-name">{cvData.name}</span>
          <span className="hero-role">{cvData.role}</span>
        </h1>

        <p className="hero-tagline">{cvData.tagline}</p>
        <p className="hero-summary">{cvData.summary}</p>

        {/* CTA buttons */}
        <div className="hero-actions" style={{ gap: "200px", margin: "auto" }}>
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={(e) => handleScroll(e, "#contact")}
          >
            Hire Me &rarr;
          </a>
          <a href={cvData.myCVdocx} download className="btn btn-outline">
            Download CV
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-scroll"
        aria-hidden="true"
        style={{ margin: "auto" }}
      >
        <div className="hero-scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}
