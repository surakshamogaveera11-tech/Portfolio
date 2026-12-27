import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./BrandIcons";

export default function Navbar({ active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 820) setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  return (
    <>
      <nav className="site-nav" aria-label="Primary navigation">
        <div className="wrap nav-inner">
          <a href="#home" className="logo" onClick={() => setOpen(false)}>
            {profile.displayName}
            <span className="logo-dot">.</span>
          </a>

          <div className="nav-right">
            <div className="nav-links">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${active === link.id ? "is-active" : ""}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="nav-controls">
              <button
                type="button"
                className="theme-btn"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? <SunIcon size={13} /> : <MoonIcon size={13} />}
                <span>{theme === "dark" ? "Light" : "Dark"}</span>
              </button>

              <button
                type="button"
                className="burger"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
                aria-controls="mobile-navigation"
              >
                {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {open && (
        <>
          <div
            className="mobile-menu-backdrop"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation"
            className="mobile-menu"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? "is-active" : ""}
                onClick={() => setOpen(false)}
              >
                <span>{link.label}</span>
                <span className="mono" style={{ fontSize: "0.75rem" }}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>
        </>
      )}
    </>
  );
}
