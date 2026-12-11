export default function About() {
  return (
    <section id="about">
      <div className="container-narrow">
        <div className="eyebrow-mono">
          <span className="idx">01</span> about
        </div>
        <h2 className="section-title">I like building things end to end</h2>

        <div className="about-grid">
          <div className="about-body">
            <p>
              I enjoy taking a feature from its first idea to a working
              interface. Building with both Java and React has taught me how
              much better an application feels when its frontend and API are
              made to work together.
            </p>
            <p>
              My internship and full-stack projects have given me hands-on
              experience across UI, REST APIs, and databases. I especially
              enjoy making complex workflows feel clear and straightforward
              to use.
            </p>
          </div>

          <div className="stat-list">
            <div className="stat-row">
              <span className="stat-num">FS</span>
              <span className="stat-label">
                Previously, Full Stack Developer at Arigen Technology
              </span>
            </div>
            <div className="stat-row">
              <span className="stat-num">BCA</span>
              <span className="stat-label">Glocal University</span>
            </div>
            <div className="stat-row">
              <span className="stat-num">Java</span>
              <span className="stat-label">Spring Boot, REST APIs, JWT</span>
            </div>
            <div className="stat-row">
              <span className="stat-num">MERN</span>
              <span className="stat-label">React, Node, Express, MongoDB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
