const TIMELINE = [
  {
    date: "Dec 2025 — Present",
    role: "Full Stack Developer",
    org: "Arigen Technology",
    desc: "Working across the Java full-stack and React.js, involved in requirement analysis, application design, development, debugging, testing, and deployment. Building and maintaining responsive web applications with Java, Spring Boot, React.js, REST APIs, MySQL, HTML, CSS, and JavaScript.",
  },
  {
    date: "Jul 2025 — Oct 2025",
    role: "IT Intern",
    org: "Accredit Technologies",
    desc: "Hands-on internship across the frontend and backend: HTML, CSS, JavaScript, Bootstrap, Vue.js, Nuxt.js, PHP, MySQL/SQL, Node.js, and Express.js. Built and tested web components, REST APIs, and database-driven features, plus API testing with Postman.",
  },
  {
    date: "Expected 2027",
    role: "Bachelor of Computer Applications (BCA)",
    org: "Glocal University",
    desc: "Coursework covering data structures, databases, and software engineering fundamentals, alongside independent full-stack projects.",
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="container-narrow">
        <div className="eyebrow-mono">
          <span className="idx">03</span> experience
        </div>
        <h2 className="section-title">Where I've been spending my time</h2>

        <div className="timeline">
          {TIMELINE.map((item) => (
            <div className="timeline-item" key={item.role}>
              <div className="timeline-date">{item.date}</div>
              <div>
                <div className="timeline-role">{item.role}</div>
                <div className="timeline-org">{item.org}</div>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
