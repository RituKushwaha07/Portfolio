export default function Footer() {
  return (
    <footer className="site-footer container-narrow">
      <p>© {new Date().getFullYear()} Ritu Kushwaha. Built with the MERN stack.</p>
      <div className="footer-social">
        <a href="https://github.com/RituKushwaha07" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/ritu-kushwaha-981169302/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
