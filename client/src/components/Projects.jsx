import { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ok | error | empty

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
        setStatus(data.length ? "ok" : "empty");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <section id="projects">
      <div className="container-narrow">
        <div className="eyebrow-mono">
          <span className="idx">04</span> projects
        </div>
        <h2 className="section-title">Things I've built</h2>

        {status === "loading" && (
          <div className="project-state">Loading projects…</div>
        )}

        {status === "error" && (
          <div className="project-state">
            Couldn't reach the API at /api/projects. Make sure the backend
            server is running and MongoDB is connected — see the README.
          </div>
        )}

        {status === "empty" && (
          <div className="project-state">
            No projects yet. Run <code>npm run seed</code> in /server, or add
            projects via the API.
          </div>
        )}

        {status === "ok" && (
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project._id}>
                <div className="project-card-top">
                  <h3>{project.title}</h3>
                  {project.featured && (
                    <span className="featured-badge">Featured</span>
                  )}
                </div>
                <p>{project.description}</p>
                {project.tech?.length > 0 && (
                  <div className="tech-tags">
                    {project.tech.map((t) => (
                      <span className="tech-tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="project-links">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      Code ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}