import { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

const SOCIALS = [
  {
    href: "https://linkedin.com/in/pugalenthi-jayasankar",
    icon: FaLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/pugalenthijayasankar34",
    icon: FaGithub,
    label: "GitHub project",
  },
];

export default function Sidebar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Smooth-scroll to a section, then close the mobile menu if it was open
  function handleNavClick(e, id) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <header className="sidebar">
      <div className="sidebar__top">
        <div className="sidebar__profile">
          <img
            className="sidebar__avatar"
            src="/profile.jpg"
            alt="Pugalenthi J"
          />
          <h1 className="sidebar__name">Pugalenthi J</h1>
          <h2 className="sidebar__role">Frontend Developer</h2>
        </div>
        <p className="sidebar__desc">
          I build clean, responsive interfaces with React &amp; modern CSS.
        </p>

        {/* Hamburger — only visible on small screens (see index.css) */}
        <button
          className={`sidebar__toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <nav className={`sidebar__nav ${menuOpen ? "is-open" : ""}`} aria-label="In-page">
        <ul>
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                className={activeSection === id ? "is-active" : ""}
              >
                <span className="sidebar__nav-line" />
                <span className="sidebar__nav-label">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="sidebar__socials">
        {SOCIALS.map(({ href, icon: Icon, label }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <Icon size={20} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
