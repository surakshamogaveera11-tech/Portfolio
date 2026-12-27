import { ArrowUpRightIcon, GithubIcon } from "./BrandIcons";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";

export default function ProjectCard({
  index,
  id,
  category,
  title,
  summary,
  tech,
  githubUrl,
  liveUrl,
  screenshotHint,
}) {
  const isReversed = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Reveal
      as="article"
      direction={isReversed ? "right" : "left"}
      className={`project-feature-row ${isReversed ? "is-reversed" : ""}`}
    >
      <div className="project-media-col">
        <ProjectPreview id={id} title={title} screenshotHint={screenshotHint} />
      </div>

      <div className="project-text-col">
        <span className="project-kicker">
          {num} · {category}
        </span>
        <h3>{title}</h3>
        <div className="project-desc-card">{summary}</div>

        <div className="project-tech-list">
          {tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-actions">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-link is-accent"
            >
              <span>Live demo</span>
              <ArrowUpRightIcon size={13} />
            </a>
          ) : (
            <span className="proj-link-soon">Live link coming soon</span>
          )}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-link"
          >
            <GithubIcon size={14} />
            <span>GitHub</span>
            <ArrowUpRightIcon size={13} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
