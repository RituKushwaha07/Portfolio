const SKILL_GROUPS = [
  {
    title: "Frontend",
    description: "Interfaces & user experience",
    skills: ["React.js", "JavaScript", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    description: "Application logic & APIs",
    skills: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs", "JWT"],
  },
  {
    title: "Database & Tools",
    description: "Databases, developer tools & deployment",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "IntelliJ IDEA",
      "Vercel",
      "Docker (basics)",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container-narrow">
        <div className="eyebrow-mono">
          <span className="idx">02</span> skills
        </div>
        <h2 className="section-title">What I build with</h2>

        <div className="skills-groups">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-group" key={group.title}>
              <div className="skill-group-heading">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
