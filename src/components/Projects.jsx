import { profile, projects } from "../data/portfolio";
import { ArrowUpRightIcon } from "./BrandIcons";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects">
      <div className="inner">
        <SectionHeading number="04" title="Projects" direction="right" />

        <div className="projects-stack">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} index={index} {...project} />
          ))}
        </div>

        <Reveal className="projects-more" direction="left">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <span>More on GitHub</span>
            <ArrowUpRightIcon size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
