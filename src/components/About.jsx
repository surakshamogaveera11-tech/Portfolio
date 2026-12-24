import { useEffect, useRef, useState } from "react";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { aboutChips, aboutHighlights, aboutParagraphs, education, stats } from "../data/portfolio";
import useInView from "../hooks/useInView";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

function AnimatedStat({ value, decimals = 0, suffix = "", label, note }) {
  const [ref, inView] = useInView(0.25);
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return undefined;
    startedRef.current = true;

    const duration = 1100;
    const start = performance.now();
    let frameId = 0;

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <TiltCard className="glass-card animated-border stat-card">
      <div ref={ref}>
        <b className="stat-value grad">
          {display.toFixed(decimals)}
          {suffix}
        </b>
        <span className="stat-label">{label}</span>
        <span className="stat-note">{note}</span>
      </div>
    </TiltCard>
  );
}

export default function About({ onHoverSound }) {
  const [activeHighlight, setActiveHighlight] = useState(aboutHighlights[0].id);

  return (
    <section id="about">
      <div className="wrap">
        <SectionHeading
          eyebrow="About Me"
          before="Engineering ideas with "
          highlight="curiosity & craft"
          subtitle="Blending computer applications rigor with modern frontend motion to build reliable, intuitive experiences."
        />

        <div className="about-bento">
          <Reveal className="glass-card animated-border about-story">
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--accent2)" }}>
              <Sparkles size={18} />
              <span className="mono" style={{ fontSize: "0.78rem", letterSpacing: "0.12em" }}>
                DEVELOPER PROFILE
              </span>
            </div>

            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="chips">
              {aboutChips.map((chip) => (
                <span key={chip} className="chip">
                  <MapPin size={13} color="#00d4ff" />
                  <span>{chip}</span>
                </span>
              ))}
            </div>

            <div className="about-highlights">
              {aboutHighlights.map((item) => {
                const isSelected = activeHighlight === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`highlight-tab ${isSelected ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveHighlight(item.id);
                      onHoverSound?.(640);
                    }}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="about-side">
            <Reveal className="stats-grid" delay={0.1}>
              {stats.map((stat) => (
                <AnimatedStat key={stat.label} {...stat} />
              ))}
            </Reveal>

            <Reveal className="glass-card edu-snapshot" delay={0.16}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <GraduationCap size={19} color="#00d4ff" />
                <h3 style={{ fontSize: "1.06rem" }}>Academic Snapshot</h3>
              </div>
              {education.map((item) => (
                <div key={item.shortDegree} className="edu-snapshot-row">
                  <div>
                    <strong style={{ display: "block", fontSize: "0.94rem" }}>{item.shortDegree}</strong>
                    <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{item.lines[0]}</span>
                  </div>
                  <span className="skill-badge">{item.score}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
