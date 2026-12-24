import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sparkles, Sun, Volume2, VolumeX, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";

export default function Navbar({
  active,
  theme,
  onToggleTheme,
  soundEnabled = false,
  onToggleSound,
  onNavSound,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="site-nav">
        <div className="wrap nav-inner">
          <a href="#home" className="logo" onClick={() => onNavSound?.(500)}>
            <span className="logo-mark">
              <Sparkles size={16} />
            </span>
            <span>
              {profile.displayName}
              <span className="grad">.</span>
            </span>
          </a>

          <div className="nav-links">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${isActive ? "on" : ""}`}
                  onMouseEnter={() => onNavSound?.(640)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-pill-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="nav-actions">
            {onToggleSound && (
              <button
                type="button"
                className={`icon-btn ${soundEnabled ? "is-active" : ""}`}
                onClick={onToggleSound}
                aria-label={soundEnabled ? "Disable interface sound" : "Enable interface sound"}
                title={soundEnabled ? "Sound: On" : "Sound: Off"}
              >
                {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
            )}

            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                onNavSound?.(540);
                onToggleTheme();
              }}
              aria-label="Toggle dark and light theme"
              title="Toggle theme"
            >
              {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              type="button"
              className="icon-btn burger"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? "on" : ""}
                onClick={() => {
                  onNavSound?.(520);
                  setOpen(false);
                }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
