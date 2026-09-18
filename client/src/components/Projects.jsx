import { useEffect, useState } from "react";

// ✅ API_URL — same as Contact.jsx
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ok | error | empty

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)   // ✅ API_URL use karo
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
        setStatus(data.length ? "ok" : "empty");
      })
      .catch((err) => {
        console.error("Projects fetch failed:", err);
        setStatus("error");
      });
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
            Couldn't reach the API. Make sure the backend is running.
          </div>
        )}

        {status === "empty" && (
          <div className="project-state">
            No projects yet. Run <code>npm run seed</code> in /server.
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