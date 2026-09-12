const SKILL_GROUPS = [
  {
    title: "Frontend",
    accent: false,
    skills: [
      { name: "React", level: 85 },
      { name: "JavaScript", level: 85 },
      { name: "HTML / CSS", level: 90 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    title: "Backend",
    accent: true,
    skills: [
      { name: "Java", level: 80 },
      { name: "Spring Boot", level: 70 },
      { name: "Node.js / Express.js", level: 80 },
      { name: "REST APIs / JWT Auth", level: 85 },
    ],
  },
  {
    title: "Database & Tools",
    accent: false,
    skills: [
      { name: "MySQL", level: 80 },
      { name: "MongoDB", level: 80 },
      { name: "Git / GitHub", level: 85 },
      { name: "Postman / VS Code", level: 85 },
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
              <h4>{group.title}</h4>
              {group.skills.map((skill) => (
                <div className="skill-bar-row" key={skill.name}>
                  <div className="skill-bar-label">
                    <span>{skill.name}</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className={`skill-bar-fill ${group.accent ? "accent" : ""}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
