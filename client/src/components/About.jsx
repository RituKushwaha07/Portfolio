export default function About() {
  return (
    <section id="about">
      <div className="container-narrow">
        <div className="eyebrow-mono">
          <span className="idx">01</span> about
        </div>
        <h2 className="section-title">A developer who likes finishing what she starts</h2>

        <div className="about-grid">
          <div className="about-body">
            <p>
              I'm a Full Stack Developer at Arigen Technology, working across
              the Java full-stack and React.js — from requirement analysis
              and application design through development, debugging,
              testing, and deployment. Before that, I completed an IT
              internship at Accredit Technologies, where I got hands-on with
              both frontend and backend development.
            </p>
            <p>
              I'm pursuing a Bachelor of Computer Applications at Glocal
              University, and I build full-stack projects end to end —
              designing the data model, writing the API, and building the
              interface on top of it — using Java, Spring Boot, React.js,
              Node.js, Express.js, MySQL, and MongoDB.
            </p>
            <p>
              I like the parts of development other people skip: naming
              things clearly, handling the edge case, writing an error
              message that actually helps. That's the standard I hold my own
              code to.
            </p>
          </div>

          <div className="stat-list">
            <div className="stat-row">
              <span className="stat-num">FS</span>
              <span className="stat-label">
                Full Stack Developer at Arigen Technology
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
