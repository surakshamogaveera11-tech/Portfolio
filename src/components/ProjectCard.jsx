import { Eye } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function ProjectCard({
  colors,
  previewType,
  subtitle,
  title,
  summary,
  points,
  tech,
  githubUrl,
  demoLabel,
  onInspect,
}) {
  return (
    <Reveal>
      <TiltCard as="article" className="glass-card animated-border project-card" maxTilt={8}>
        <div
          className="project-stage"
          style={{ "--c1": colors[0], "--c2": colors[1] }}
        >
          <ProjectPreview type={previewType} />
        </div>

        <div className="project-body">
          <div className="project-subtitle">{subtitle}</div>
          <h3>{title}</h3>
          <p className="project-summary">{summary}</p>

          <ul className="project-points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="chips">
            {tech.map((item) => (
              <span key={item} className="skill-badge">
                {item}
              </span>
            ))}
          </div>

          <div className="project-footer">
            <button type="button" className="btn primary btn-sm" onClick={onInspect}>
              <Eye size={15} />
              <span>{demoLabel || "Preview"}</span>
            </button>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn ghost btn-sm"
            >
              <GithubIcon size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}
