import { useEffect, useState } from "react";

// ✅ API_URL — same as Contact.jsx
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const FALLBACK_PROJECTS = [
  {
    _id: "hrms",
    title: "HRMS — Human Resource Management System",
    description:
      "Employee records, attendance, payroll, and leave management with a responsive React frontend and Java/Spring Boot REST API.",
    tech: ["React.js", "Java", "Spring Boot", "PostgreSQL"],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "",
    featured: true,
  },
  {
    _id: "e-commerce",
    title: "E-Commerce Web Application",
    description:
      "Online shopping application with authentication, product search and filtering, admin product management, and cart functionality.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "https://e-commerce-frontend-orcin-one.vercel.app/",
    featured: true,
  },
  {
    _id: "restaurant-booking",
    title: "Multi-Restaurant Table Booking",
    description:
      "Restaurant discovery and table booking with customer reservations, owner tools, and an admin dashboard.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "https://multi-restaurant-table-booking-s781.vercel.app/",
    featured: true,
  },
];

function getPreviewType(title) {
  const normalizedTitle = title.toLowerCase();
  if (normalizedTitle.includes("hrms") || normalizedTitle.includes("human resource")) {
    return "hrms";
  }
  if (normalizedTitle.includes("e-commerce") || normalizedTitle.includes("ecommerce")) {
    return "shop";
  }
  if (normalizedTitle.includes("restaurant") || normalizedTitle.includes("booking")) {
    return "dining";
  }
  return "default";
}

function ProjectPreview({ project }) {
  const previewType = getPreviewType(project.title);

  return (
    <div className={`project-preview preview-${previewType}`} aria-hidden="true">
      <div className="preview-toolbar">
        <span />
        <span />
        <span />
        <div className="preview-address">ritu.dev / {previewType}</div>
      </div>
      <div className="preview-screen">
        <div className="preview-sidebar">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="preview-main">
          <div className="preview-heading">
            <div>
              <span className="preview-overline">WORKSPACE</span>
              <strong>
                {previewType === "hrms" && "Team overview"}
                {previewType === "shop" && "Discover products"}
                {previewType === "dining" && "Find a table"}
                {previewType === "default" && project.title}
              </strong>
            </div>
            <span className="preview-avatar">RK</span>
          </div>
          <div className="preview-summary">
            <span />
            <span />
            <span />
          </div>
          {previewType === "shop" ? (
            <div className="preview-products">
              <span />
              <span />
              <span />
            </div>
          ) : previewType === "dining" ? (
            <div className="preview-bookings">
              <span />
              <span />
              <span />
            </div>
          ) : (
            <div className="preview-chart">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [apiNotice, setApiNotice] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid projects response");
        if (data.length) {
          setProjects(data);
          setApiNotice("");
        } else {
          setApiNotice("Live project data is empty; showing the saved portfolio projects.");
        }
      })
      .catch((err) => {
        console.error("Projects fetch failed:", err);
        setProjects(FALLBACK_PROJECTS);
        setApiNotice("Live project data is unavailable; showing the saved portfolio projects.");
      });
  }, []);

  return (
    <section id="projects">
      <div className="container-narrow">
        <div className="eyebrow-mono">
          <span className="idx">04</span> projects
        </div>
        <h2 className="section-title">Things I've built</h2>

        {apiNotice && (
          <div className="project-state project-state-notice" role="status">
            {apiNotice}
          </div>
        )}
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project._id}>
              {project.image ? (
                <div className="project-preview project-image">
                  <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
                </div>
              ) : (
                <ProjectPreview project={project} />
              )}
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
      </div>
    </section>
  );
}