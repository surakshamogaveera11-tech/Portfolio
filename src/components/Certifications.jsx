import { certifications } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="training">
      <div className="wrap">
        <SectionHeading
          number="05"
          title="Training and certificates"
          lead="Short workshops, virtual programs, and webinars I have completed outside regular lectures."
        />

        <div className="cert-list">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} className="cert-item" delay={(idx % 2) * 0.04}>
              <div className="cert-meta">
                {cert.tag} · {cert.issuer}
              </div>
              <h3>{cert.title}</h3>
              <p className="cert-desc">{cert.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
