import photo from "../assets/profile.jpg";
import { profile } from "../data/portfolio";
import { ArrowUpRightIcon } from "./BrandIcons";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="inner hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker hero-stagger hero-stagger-1">
            Hi, my name is
          </p>
          <h1 className="hero-name hero-stagger hero-stagger-2">
            {profile.displayName}
          </h1>
          <p className="hero-role hero-stagger hero-stagger-3">
            {profile.role}
          </p>
          <p className="hero-intro hero-stagger hero-stagger-4">
            {profile.intro}
          </p>

          <div className="hero-buttons hero-stagger hero-stagger-5">
            <a href="#projects" className="btn-accent">
              <span>View projects</span>
              <ArrowUpRightIcon size={15} />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact me
            </a>
          </div>
        </div>

        <div className="hero-photo-col hero-stagger hero-stagger-6">
          <div className="photo-offset-frame">
            <div className="photo-box">
              <img
                src={photo}
                alt={`Portrait of ${profile.name}`}
                width="640"
                height="640"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
