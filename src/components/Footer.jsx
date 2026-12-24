import { profile } from "../data/portfolio";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <strong className="grad">{profile.displayName}</strong> · {profile.title}
        </div>
        <div>
          © {new Date().getFullYear()} {profile.name}. Engineered with React, Three.js, GSAP &amp; Framer Motion.
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
