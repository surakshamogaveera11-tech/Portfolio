import { profile, projects } from "../data/portfolio";
import { ArrowUpRightIcon } from "./BrandIcons";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHeading
          number="02"
          title="Selected projects"
          lead="A few projects from college and personal practice. Real screenshots can be dropped into src/assets/projects/ anytime."
        />

        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} index={index} {...project} />
          ))}
        </div>

        <Reveal className="projects-footer-link">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <span>More code on GitHub</span>
            <ArrowUpRightIcon size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
