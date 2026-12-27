import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import {
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./BrandIcons";

export default function Navbar({ active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#home" className="brand-mark" onClick={() => setOpen(false)}>
            {profile.displayName}
            <span>.</span>
          </a>

          <nav className="top-links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`top-link ${active === link.id ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="top-actions">
            <button
              type="button"
              className="icon-pill"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              title={theme === "light" ? "Dark mode" : "Light mode"}
            >
              {theme === "light" ? <MoonIcon size={16} /> : <SunIcon size={16} />}
            </button>

            <a href="#contact" className="btn-solid btn-compact top-hire-btn">
              Hire me
            </a>

            <button
              type="button"
              className="icon-pill menu-toggle"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="fullscreen-menu"
            >
              <MenuIcon size={18} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="fullscreen-menu"
        className={`mobile-overlay ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!open}
      >
        <div className="overlay-top">
          <span className="brand-mark">
            {profile.displayName}
            <span>.</span>
          </span>
          <button
            type="button"
            className="icon-pill"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="overlay-nav" aria-label="Mobile sections">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "is-active" : ""}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span>{link.label}</span>
              <ArrowUpRightIcon size={24} />
            </a>
          ))}
        </nav>

        <div className="overlay-footer">
          <a
            href="#contact"
            className="btn-solid"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            Hire me
          </a>

          <div className="overlay-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
              Email
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
