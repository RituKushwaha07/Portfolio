// import { useState } from "react";

// const LINKS = [
//   { href: "#about", label: "About" },
//   { href: "#skills", label: "Skills" },
//   { href: "#experience", label: "Experience" },
//   { href: "#projects", label: "Projects" },
//   { href: "#contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="site-nav">
//       <div className="inner">
//         <a href="#top" className="brand-mark">
//           Ritu<span className="dot"> Kushwaha</span>
//         </a>
//         <nav className={`nav-links ${open ? "open" : ""}`}>
//           {LINKS.map((link) => (
//             <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
//               {link.label}
//             </a>
//           ))}
//         </nav>
//         <button
//           className="nav-toggle"
//           onClick={() => setOpen((v) => !v)}
//           aria-label="Toggle navigation"
//           aria-expanded={open}
//         >
//           {open ? "Close" : "Menu"}
//         </button>
//       </div>
//     </header>
//   );
// }




import { useState } from "react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="inner">
        <a href="#top" className="brand-mark">
          Ritu<span className="dot"> Kushwaha</span>
        </a>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}