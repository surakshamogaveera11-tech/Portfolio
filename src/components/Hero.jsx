import photo from "../assets/profile.jpg";
import { marqueeTech, profile } from "../data/portfolio";
import { ArrowUpRightIcon, CodeBracketIcon } from "./BrandIcons";

export default function Hero() {
  return (
    <>
      <section id="home" className="hero-editorial">
        <div className="container hero-layout">
          <div className="hero-copy-col">
            <span className="hero-badge-line">{profile.availability}</span>

            <h1 className="hero-headline">
              {profile.displayName}
              <span className="hero-headline-line2">builds for the web.</span>
            </h1>

            <p className="hero-sentence">{profile.intro}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-solid">
                <span>View projects</span>
                <ArrowUpRightIcon size={16} />
              </a>
              <a href="#contact" className="btn-line">
                Get in touch
              </a>
            </div>
          </div>

          <div className="hero-arch-col">
            <div className="arch-composition">
              <div className="arch-frame">
                <img
                  src={photo}
                  alt={`Portrait of ${profile.name}`}
                  width="640"
                  height="800"
                />
              </div>

              <div className="rotating-badge" aria-hidden="true">
                <svg className="rotating-badge-svg" viewBox="0 0 120 120">
                  <defs>
                    <path
                      id="badge-circle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text className="rotating-badge-text" textLength="264">
                    <textPath href="#badge-circle">
                      BCA STUDENT • FULL-STACK DEVELOPER •{" "}
                    </textPath>
                  </text>
                </svg>
                <span className="rotating-badge-center">
                  <CodeBracketIcon size={16} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-strip" aria-label="Technologies I use">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
              {marqueeTech.map((item) => (
                <span className="marquee-item" key={`${dup}-${item}`}>
                  <span>{item}</span>
                  <span className="marquee-sep" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
