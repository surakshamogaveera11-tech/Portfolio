import { useState } from "react";
import { certifications } from "../data/portfolio";
import { MinusIcon, PlusIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  const [openId, setOpenId] = useState(certifications[0].id);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="training" className="ed-section">
      <div className="container">
        <SectionHeading
          eyebrow="Training"
          title="Courses &"
          italic="certificates."
          aside="Click any row to read a short summary of what the program covered."
        />

        <Reveal className="accordion-list">
          {certifications.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `training-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className={`accordion-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="accordion-trigger"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="accordion-idx">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="accordion-heading-group">
                    <span className="accordion-title">{item.title}</span>
                    <span className="accordion-meta">{item.issuer}</span>
                  </span>
                  <span className="accordion-icon" aria-hidden="true">
                    {isOpen ? <MinusIcon size={16} /> : <PlusIcon size={16} />}
                  </span>
                </button>

                <div id={panelId} className="accordion-panel">
                  <div className="accordion-panel-inner">
                    <div className="accordion-content">
                      <span className="accordion-tag">{item.tag}</span>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
