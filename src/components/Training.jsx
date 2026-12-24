import { training } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Training() {
  return (
    <section id="training">
      <div className="wrap">
        <SectionHeading eyebrow="Experience" before="Training & " highlight="certifications" />
        <div className="timeline">
          {training.map((t) => (
            <Reveal className="glass-card timeline-item" key={t.title}>
              <div className="tech-category-tag" style={{ marginBottom: 8 }}>{t.tag}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
