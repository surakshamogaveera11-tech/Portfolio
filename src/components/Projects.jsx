import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Sparkles, X } from "lucide-react";
import { profile, projects } from "../data/portfolio";
import { GithubIcon } from "./BrandIcons";
import MagneticButton from "./MagneticButton";
import ProjectCard from "./ProjectCard";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const projectCategories = ["All", "React.js", "JavaScript", "UI / CSS"];

export default function Projects({ onHoverSound }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const visibleProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects">
      <div className="wrap">
        <SectionHeading
          eyebrow="Project Showcase"
          before="Interactive builds & "
          highlight="digital craft"
          subtitle="Explore each project card in 3D perspective or launch an interactive preview to inspect features and architecture."
        />

        <Reveal className="skills-filter">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${filter === cat ? "is-active" : ""}`}
              onClick={() => {
                setFilter(cat);
                onHoverSound?.(600);
              }}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onInspect={() => {
                setSelected(project);
                onHoverSound?.(680);
              }}
            />
          ))}
        </div>

        <Reveal style={{ textAlign: "center", marginTop: 42 }}>
          <MagneticButton
            as="a"
            className="btn ghost"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => onHoverSound?.(580)}
          >
            <GithubIcon size={18} />
            <span>More Repositories on GitHub</span>
            <ExternalLink size={16} />
          </MagneticButton>
        </Reveal>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 18 }}>
                <div>
                  <div className="project-subtitle">{selected.subtitle}</div>
                  <h3 style={{ fontSize: "1.5rem", marginTop: 4 }}>{selected.title}</h3>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSelected(null)}
                  aria-label="Close project preview"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="project-stage" style={{ height: 240, marginBottom: 20, "--c1": selected.colors[0], "--c2": selected.colors[1] }}>
                <ProjectPreview type={selected.previewType} />
              </div>

              <p style={{ color: "var(--muted)", marginBottom: 16 }}>{selected.summary}</p>

              <ul className="project-points" style={{ marginBottom: 18 }}>
                {selected.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <div className="chips" style={{ marginBottom: 22 }}>
                {selected.highlights?.map((h) => (
                  <span key={h} className="chip">
                    <Sparkles size={13} color="#00d4ff" />
                    <span>{h}</span>
                  </span>
                ))}
                {selected.tech.map((t) => (
                  <span key={t} className="skill-badge">
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn primary btn-sm"
                >
                  <GithubIcon size={16} />
                  <span>View on GitHub</span>
                </a>
                <button type="button" className="btn ghost btn-sm" onClick={() => setSelected(null)}>
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
