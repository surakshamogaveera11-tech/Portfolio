import { Briefcase, GraduationCap } from "lucide-react";
import { education, journeyTimeline } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

export default function Education() {
  return (
    <section id="journey">
      <div className="wrap">
        <SectionHeading
          eyebrow="Experience & Education"
          before="Academic milestones & "
          highlight="developer timeline"
          subtitle="A chronological view of my computer applications degree, technical sprints, and industry virtual experiences."
        />

        <div className="journey-layout">
          <div className="timeline">
            {journeyTimeline.map((entry, idx) => (
              <Reveal key={entry.title} delay={idx * 0.05} className="glass-card animated-border timeline-item">
                <div className="timeline-meta">
                  <span className="tech-category-tag">{entry.period}</span>
                  <span className="skill-badge">
                    {entry.type === "Education" ? (
                      <GraduationCap size={12} style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />
                    ) : (
                      <Briefcase size={12} style={{ display: "inline", verticalAlign: "-2px", marginRight: 5 }} />
                    )}
                    {entry.type}
                  </span>
                </div>
                <h3>{entry.title}</h3>
                <div className="timeline-org">{entry.org}</div>
                <p>{entry.desc}</p>
              </Reveal>
            ))}
          </div>

          <div className="edu-cards-stack">
            {education.map((edu, idx) => (
              <Reveal key={edu.shortDegree} delay={idx * 0.07}>
                <TiltCard className="glass-card animated-border edu-card">
                  <span className="tech-category-tag">{edu.period}</span>
                  <b className="edu-score grad">{edu.score}</b>
                  <h3 style={{ fontSize: "1.12rem", marginBottom: 6 }}>{edu.degree}</h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: 14 }}>
                    {edu.lines[0]}
                    <br />
                    {edu.lines[1]}
                  </p>
                  <div className="chips">
                    {edu.highlights.map((h) => (
                      <span key={h} className="chip">
                        {h}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
