import { useState } from "react";

// ✅ API_URL variable — Vercel pe env se aayega, local pe fallback
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: "idle", text: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ state: "sending", text: "" });

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          state: "err",
          text: data.error || "Something went wrong.",
        });
        return;
      }

      setStatus({
        state: "ok",
        text: "Message sent — I'll get back to you soon.",
      });
      setForm(initialForm);
    } catch (err) {
      console.error(err);
      setStatus({
        state: "err",
        text: "Couldn't reach the server. Is the backend running?",
      });
    }
  }

  return (
    <section id="contact">
      <div className="container-narrow">
        <div className="eyebrow-mono">
          <span className="idx">05</span> contact
        </div>
        <h2 className="section-title">Let's work together</h2>

        <div className="contact-grid">
          <div className="contact-intro">
            <span className="contact-overline">HAVE A PROJECT IN MIND?</span>
            <p className="text-muted-custom">
              Open to full-time roles and internships involving Java, Spring
              Boot, or the MERN stack. The fastest way to reach me is the form
              or LinkedIn.
            </p>
            <div className="contact-links">
              <a
                className="contact-link-row"
                href="https://www.linkedin.com/in/ritu-kushwaha-981169302/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-link-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 18.5H5V9h3ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48Zm12 10.8h-3v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7h-3V9h2.88v1.3h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.6 2 3.6 4.58Z" />
                  </svg>
                </span>
                <span>LinkedIn — ritu-kushwaha</span>
              </a>
              <a
                className="contact-link-row"
                href="https://github.com/RituKushwaha07"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-link-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.01 3.04 1.42.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.69.12 2.98.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                </span>
                <span>GitHub — RituKushwaha07</span>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <span className="contact-overline">01 / SEND A MESSAGE</span>
              <h3>Tell me what you're working on</h3>
              <p>Share a few details and I'll get back to you.</p>
            </div>
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="A little about your project or opportunity..."
                required
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn-brass"
              disabled={status.state === "sending"}
              aria-busy={status.state === "sending"}
            >
              {status.state === "sending" ? "Sending…" : "Send message"}
              {status.state !== "sending" && <span aria-hidden="true">↗</span>}
            </button>

            {status.text && (
              <p
                className={`form-status ${
                  status.state === "ok" ? "ok" : "err"
                }`}
                role={status.state === "err" ? "alert" : "status"}
                aria-live="polite"
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}