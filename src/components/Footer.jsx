import { navLinks, profile } from "../data/portfolio";
import { ArrowUpIcon } from "./BrandIcons";

export default function Footer() {
  return (
    <footer className="editorial-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-wordmark">
              {profile.displayName}
              <span>.</span>
            </div>
            <p className="footer-sub">
              {profile.role} · {profile.shortLocation}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
          </span>
          <a href="#home" className="footer-back-link">
            <span>Back to top</span>
            <ArrowUpIcon size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
