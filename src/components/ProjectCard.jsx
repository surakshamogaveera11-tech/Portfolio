import { ArrowUpRightIcon, GithubIcon } from "./BrandIcons";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";

export default function ProjectCard({
  index,
  id,
  title,
  year,
  summary,
  tech,
  githubUrl,
  liveUrl,
  screenshotHint,
}) {
  const isFlipped = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Reveal
      as="article"
      className={`project-row ${isFlipped ? "is-flipped" : ""}`}
      delay={index * 0.04}
    >
      <div className="project-media">
        <ProjectPreview id={id} title={title} screenshotHint={screenshotHint} />
      </div>

      <div className="project-info">
        <div className="project-meta-top">
          <span className="project-num">{num}</span>
          <span>{year}</span>
        </div>

        <h3 className="project-title">{title}</h3>
        <p className="project-summary">{summary}</p>
        <p className="project-tech">{tech.join(" · ")}</p>

        <div className="project-links">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link accent"
            >
              <span>Live site</span>
              <ArrowUpRightIcon size={14} />
            </a>
          ) : (
            <span className="link-muted-note">Live link coming soon</span>
          )}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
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
