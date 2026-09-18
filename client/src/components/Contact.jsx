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
          <div>
            <p className="text-muted-custom">
              Open to full-time roles and internships involving Java, Spring
              Boot, or the MERN stack. The fastest way to reach me is the
              form, or directly through LinkedIn.
            </p>
            <div className="contact-links">
              <a
                className="contact-link-row"
                href="https://www.linkedin.com/in/ritu-kushwaha-981169302/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn — ritu-kushwaha
              </a>
              <a
                className="contact-link-row"
                href="https://github.com/RituKushwaha07"
                target="_blank"
                rel="noreferrer"
              >
                GitHub — RituKushwaha07
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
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
                required
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn-brass"
              disabled={status.state === "sending"}
            >
              {status.state === "sending" ? "Sending…" : "Send message"}
            </button>

            {status.text && (
              <p
                className={`form-status ${
                  status.state === "ok" ? "ok" : "err"
                }`}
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