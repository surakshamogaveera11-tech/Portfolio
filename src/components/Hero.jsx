import photo from "../assets/profile.jpg";
import { profile } from "../data/portfolio";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon } from "./BrandIcons";

export default function Hero() {
  return (
    <header id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hero-eyebrow">{profile.availability}</p>
          <h1 className="hero-title">{profile.displayName}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <span>See my projects</span>
              <ArrowUpRightIcon size={15} />
            </a>
            <a href="#contact" className="text-link">
              Get in touch
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${profile.email}`}>
              <MailIcon size={15} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <figure className="hero-photo-wrap">
          <div className="hero-photo-frame">
            <img
              src={photo}
              alt={`Portrait of ${profile.name}`}
              width="640"
              height="800"
            />
          </div>
          <figcaption className="hero-photo-caption">
            <span>{profile.shortLocation}</span>
            <span>BCA · 8.61 CGPA</span>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}
