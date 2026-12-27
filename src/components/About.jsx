import { aboutStats, profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="ed-section">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Student by day,"
          italic="builder by habit."
        />

        <div className="about-split">
          <Reveal className="about-copy">
            <p>
              I&apos;m a BCA student at{" "}
              <span className="highlight-mark">IMJ Institution, Moodlkatte</span>{" "}
              under Mangalore University, based in Hemmadi near Udupi, Karnataka.
            </p>
            <p>
              Most of my learning happens by building practical web projects — from teaming up with classmates on the Navonmesh 2K26 college fest website to writing a simple attendance calculator in JavaScript.
            </p>
            <p>
              I care about clear structure, readable code, and pages that work comfortably on both laptops and phones. I speak Kannada and English fluently and enjoy working with supportive teams.
            </p>

            <div className="about-tags">
              <span className="about-tag">{profile.shortLocation}</span>
              <span className="about-tag">{profile.languages}</span>
              <span className="about-tag">Full-Stack Focus</span>
            </div>
          </Reveal>

          <Reveal className="stats-ledger" delay={0.08}>
            {aboutStats.map((stat) => (
              <div className="stats-cell" key={stat.label}>
                <span className="stats-big">{stat.value}</span>
                <span className="stats-name">{stat.label}</span>
                <span className="stats-detail">{stat.detail}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
