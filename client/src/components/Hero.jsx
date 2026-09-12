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

        <div className="code-card">
          <div className="code-card-head">
            <span style={{ background: "#e0605a" }} />
            <span style={{ background: "#e0b95a" }} />
            <span style={{ background: "#5ec26a" }} />
            <span className="filename">developer.json</span>
          </div>
          <pre>
            <code>
              <span className="tok-punc">{"{"}</span>
              {"\n  "}
              <span className="tok-key">"name"</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">"Ritu Kushwaha"</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">"role"</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">"Full Stack Developer"</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">"company"</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">"Arigen Technology"</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">"education"</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">"BCA, Glocal University"</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">"stack"</span>
              <span className="tok-punc">: [</span>
              <span className="tok-str">"Java"</span>
              <span className="tok-punc">, </span>
              <span className="tok-str">"Spring Boot"</span>
              <span className="tok-punc">, </span>
              <span className="tok-str">"React"</span>
              <span className="tok-punc">, </span>
              <span className="tok-str">"Node"</span>
              <span className="tok-punc">, </span>
              <span className="tok-str">"MongoDB"</span>
              <span className="tok-punc">],</span>
              {"\n  "}
              <span className="tok-key">"openTo"</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">"new opportunities"</span>
              {"\n"}
              <span className="tok-punc">{"}"}</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
