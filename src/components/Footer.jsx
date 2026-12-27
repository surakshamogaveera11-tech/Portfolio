import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner footer-row">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.shortLocation}
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
