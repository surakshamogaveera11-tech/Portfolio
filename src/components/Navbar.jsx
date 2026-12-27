import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import {
  CloseIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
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

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  const themeLabel = theme === "dark" ? "Light" : "Dark";

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="sidebar" aria-label="Sidebar navigation">
        <div className="sidebar-top">
          <a href="#home" className="sidebar-brand">
            {profile.displayName}
            <span className="sidebar-brand-dot">.</span>
          </a>
          <p className="sidebar-role">{profile.role}</p>
        </div>

        <nav className="sidebar-nav" aria-label="Primary sections">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`sidebar-link ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                <span className="sidebar-link-bar" aria-hidden="true" />
                <span className="sidebar-link-num">{link.num}</span>
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${themeLabel.toLowerCase()} theme`}
          >
            {theme === "dark" ? <SunIcon size={13} /> : <MoonIcon size={13} />}
            <span>{themeLabel} mode</span>
          </button>

          <div className="sidebar-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="social-icon-link"
              aria-label="Email"
            >
              <MailIcon size={16} />
            </a>
          </div>

          <span className="sidebar-loc">{profile.shortLocation}</span>
        </div>
      </aside>

      {/* Mobile / Tablet Top Bar */}
      <header className="mobile-topbar">
        <a href="#home" className="sidebar-brand" style={{ fontSize: "1.25rem" }}>
          {profile.displayName}
          <span className="sidebar-brand-dot">.</span>
        </a>

        <div className="mobile-topbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${themeLabel.toLowerCase()} theme`}
          >
            {theme === "dark" ? <SunIcon size={13} /> : <MoonIcon size={13} />}
            <span>{themeLabel}</span>
          </button>

          <button
            type="button"
            className="icon-square-btn"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="slide-drawer"
          >
            <MenuIcon size={18} />
          </button>
        </div>
      </header>

      {/* Slide-in Drawer Backdrop */}
      <div
        className={`drawer-backdrop ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-in Mobile Drawer */}
      <nav
        id="slide-drawer"
        className={`mobile-drawer ${open ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div>
          <div className="drawer-header">
            <span className="sidebar-brand" style={{ fontSize: "1.2rem" }}>
              {profile.displayName}
              <span className="sidebar-brand-dot">.</span>
            </span>
            <button
              type="button"
              className="icon-square-btn"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div className="drawer-links">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`drawer-link ${active === link.id ? "is-active" : ""}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
              >
                <span>{link.num}</span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="drawer-footer">
          <div className="sidebar-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="GitHub"
              tabIndex={open ? 0 : -1}
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="LinkedIn"
              tabIndex={open ? 0 : -1}
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="social-icon-link"
              aria-label="Email"
              tabIndex={open ? 0 : -1}
            >
              <MailIcon size={16} />
            </a>
          </div>
          <span className="sidebar-loc">{profile.shortLocation}</span>
        </div>
      </nav>
    </>
  );
}
