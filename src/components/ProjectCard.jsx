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
  return (
    <Reveal as="article" className="project-card" delay={(index % 2) * 0.06}>
      <div className="project-shot-wrap">
        <ProjectPreview id={id} title={title} screenshotHint={screenshotHint} />
        <span className="hover-arrow-pill" aria-hidden="true">
          View project <ArrowUpRightIcon size={14} />
        </span>
      </div>

      <div className="project-card-body">
        <span className="project-category-pill">{category}</span>
        <h3>{title}</h3>
        <p className="project-desc">{summary}</p>

        <div className="project-tech-pills">
          {tech.map((t) => (
            <span className="tech-tag" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="project-card-links">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-anchor primary"
            >
              <span>Live demo</span>
              <ArrowUpRightIcon size={14} />
            </a>
          ) : (
            <span className="proj-soon">Live link soon</span>
          )}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-anchor"
          >
            <GithubIcon size={15} />
            <span>GitHub</span>
            <ArrowUpRightIcon size={13} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
