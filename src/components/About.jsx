import { aboutParagraphs, aboutStats, profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about">
      <div className="inner">
        <SectionHeading number="01" title="About" direction="left" />

        <div className="about-bento">
          <Reveal className="bento-bio" direction="left">
            <div className="bento-bio-text">
              {aboutParagraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="bento-meta-row">
              <span>
                <strong>From:</strong> {profile.shortLocation}
              </span>
              <span>
                <strong>Languages:</strong> {profile.languages}
              </span>
              <span>
                <strong>College:</strong> IMJ, Moodlkatte
              </span>
            </div>
          </Reveal>

          <Reveal className="bento-stats" direction="right" delay={0.08}>
            {aboutStats.map((stat) => (
              <div key={stat.label} className="stat-tile">
                <span className="stat-num">{stat.value}</span>
                <div>
                  <span className="stat-title">{stat.label}</span>
                  <div className="stat-sub">{stat.note}</div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
