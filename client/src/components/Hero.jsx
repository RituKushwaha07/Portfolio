export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container-narrow hero-grid">
        <div>
          <div className="hero-kicker">// available for new opportunities</div>
          <h1>
            Ritu Kushwaha —<br />
            <span className="accent">Full Stack</span> Developer
          </h1>
          <p className="hero-sub">
            Full Stack Developer at Arigen Technology, building web
            applications with Java, Spring Boot, and React.js — with a solid
            foundation in the MERN stack from independent projects and a
            prior internship.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-brass">
              View projects
            </a>
            <a href="/resume.pdf" download className="btn-outline-custom">
              Download resume
            </a>
          </div>
          <div className="hero-social">
            <a
              href="https://github.com/RituKushwaha07"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            
            <a
              href="https://www.linkedin.com/in/ritu-kushwaha-981169302/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-frame">
            <img src="/profile.jpg" alt="Ritu Kushwaha" />
          </div>
        </div>
      </div>
    </section>
  );
}