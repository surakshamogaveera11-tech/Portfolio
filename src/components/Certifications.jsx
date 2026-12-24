import { Award, ShieldCheck } from "lucide-react";
import { certifications } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

export default function Certifications() {
  return (
    <section id="certifications" className="alt">
      <div className="wrap">
        <SectionHeading
          eyebrow="Certifications & Training"
          before="Verified learning & "
          highlight="industry programs"
          subtitle="Continuous hands-on growth across full-stack engineering, React.js, cloud platforms, data analytics, and generative AI."
        />

        <div className="certs-grid">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.04}>
              <TiltCard className="glass-card animated-border cert-card" maxTilt={6}>
                <div className="cert-preview-ribbon">
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: cert.accent }}>
                    <Award size={18} />
                    <span className="mono" style={{ fontSize: "0.72rem", letterSpacing: "0.1em" }}>
                      {cert.tag}
                    </span>
                  </div>
                  <span className="skill-badge">
                    <ShieldCheck size={12} style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }} />
                    {cert.badge}
                  </span>
                </div>

                <h3>{cert.title}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                <p className="cert-desc">{cert.desc}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
