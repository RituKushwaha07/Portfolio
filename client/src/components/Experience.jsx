const TIMELINE = [
  {
    date: "Dec 2025 — Sep 2026",
    role: "Full Stack Developer",
    org: "Arigen Technology",
    desc: "Worked across the Java full-stack and React.js, contributing to requirement analysis, application design, development, debugging, testing, and deployment. Built and maintained responsive web applications with Java, Spring Boot, React.js, REST APIs, MySQL, HTML, CSS, and JavaScript.",
    tech: ["Java", "Spring Boot", "React.js", "REST APIs", "MySQL"],
  },
  {
    date: "Jul 2025 — Oct 2025",
    role: "IT Intern",
    org: "Accredit Technologies",
    desc: "Gained hands-on frontend and backend experience with HTML, CSS, JavaScript, Bootstrap, MySQL/SQL, Node.js, and Express.js. Built and tested web components, REST APIs, and database-driven features, and tested APIs with Postman.",
    tech: ["JavaScript", "Bootstrap", "MySQL", "Postman"],
  },
  {
    date: "Expected 2027",
    role: "Bachelor of Computer Applications (BCA)",
    org: "Glocal University",
    desc: "Coursework covering data structures, databases, and software engineering fundamentals, alongside independent full-stack projects.",
    tech: [],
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
                {item.tech.length > 0 && (
                  <div className="timeline-tags">
                    {item.tech.map((skill) => (
                      <span className="tech-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
