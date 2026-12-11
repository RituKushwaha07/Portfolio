export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container-narrow hero-grid">
        <div>
          <div className="hero-kicker">Java · React · Full stack</div>
          <h1>
            Ritu Kushwaha —<br />
            <span className="accent">Full Stack</span> Developer
          </h1>
          <p className="hero-sub">
            I build full-stack web applications with Java, Spring Boot, and
            React.js, and have hands-on experience with the MERN stack from
            independent projects and a prior internship.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-brass">
              View projects
            </a>
            <a href="/Resume_RituKushwaha.pdf" download className="btn-outline-custom">
              Download resume
            </a>
          </div>
          <div className="hero-social">
            <a
              className="social-icon-link"
              href="https://github.com/RituKushwaha07"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Ritu's GitHub profile"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.01 3.04 1.42.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.69.12 2.98.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              className="social-icon-link"
              href="https://www.linkedin.com/in/ritu-kushwaha-981169302/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Ritu's LinkedIn profile"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 18.5H5V9h3ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48Zm12 10.8h-3v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7h-3V9h2.88v1.3h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.6 2 3.6 4.58Z" />
              </svg>
              LinkedIn <span aria-hidden="true">↗</span>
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