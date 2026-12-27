import { aboutFacts, aboutParagraphs, profile } from "../data/portfolio";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <Reveal className="section-index-row">
          <div className="section-number" aria-hidden="true">
            01
          </div>
          <div className="section-heading-text">
            <h2 className="section-title">A bit about me</h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-aside" delay={0.05}>
            <div className="about-aside-item">
              <strong>Location</strong>
              <span>{profile.shortLocation}</span>
            </div>
            <div className="about-aside-item">
              <strong>Degree</strong>
              <span>BCA · {profile.university}</span>
            </div>
            <div className="about-aside-item">
              <strong>Languages</strong>
              <span>{profile.languages}</span>
            </div>
          </Reveal>

          <Reveal className="about-body" delay={0.08}>
            <div className="about-paragraphs">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="about-facts">
              {aboutFacts.map((fact) => (
                <div key={fact.label}>
                  <span className="fact-value">{fact.value}</span>
                  <span className="fact-label">{fact.label}</span>
                  <span className="fact-note">{fact.note}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
