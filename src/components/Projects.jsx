import { profile, projects } from "../data/portfolio";
import { ArrowUpRightIcon } from "./BrandIcons";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="ed-section">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Selected"
          italic="work."
          aside="College and personal web projects. Drop real screenshots into src/assets/projects/ and they display automatically."
        />

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} index={idx} {...project} />
          ))}
        </div>

        <Reveal style={{ marginTop: 40 }}>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-line"
          >
            <span>See more on GitHub</span>
            <ArrowUpRightIcon size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
