import { useState } from "react";
import { motion } from "framer-motion";
import { Atom, Braces, Code2, Cpu, Database, Palette, Sparkles, Terminal } from "lucide-react";
import { skillGroups, softSkills, technicalSkills } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SkillCard from "./SkillCard";
import TiltCard from "./TiltCard";

const iconMap = {
  Code2,
  Palette,
  Braces,
  Atom,
  Terminal,
  Cpu,
  Database,
};

const categories = ["All", "Frontend", "Backend & Logic", "Database"];

export default function Skills({ onHoverSound }) {
  const [filter, setFilter] = useState("All");

  const visibleTech =
    filter === "All" ? technicalSkills : technicalSkills.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="alt">
      <div className="wrap">
        <SectionHeading
          eyebrow="Technical Arsenal"
          before="Core stack & "
          highlight="engineering toolkit"
          subtitle="Focused on building responsive frontends, structured logic, and relational data layers — without arbitrary percentage bars."
        />

        <Reveal className="skills-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${filter === cat ? "is-active" : ""}`}
              onClick={() => {
                setFilter(cat);
                onHoverSound?.(620);
              }}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="tech-orbit-grid">
          {visibleTech.map((tech, index) => {
            const Icon = iconMap[tech.icon] || Code2;
            return (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <TiltCard className="glass-card animated-border tech-node-card">
                  <div className="tech-node-top">
                    <div className="tech-icon-box" style={{ color: tech.accent }}>
                      <Icon size={22} />
                    </div>
                    <span className="tech-category-tag">{tech.category}</span>
                  </div>
                  <h3>{tech.name}</h3>
                  <div className="tech-focus">{tech.focus}</div>
                  <p className="tech-desc">{tech.description}</p>
                  <div className="tech-pulse-bar" aria-hidden="true">
                    <div className="tech-pulse-glow" />
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="skill-groups-grid">
          {skillGroups.map((group) => (
            <SkillCard key={group.title} {...group} />
          ))}
        </div>

        <Reveal className="soft-skills-row" delay={0.1}>
          {softSkills.map((item) => (
            <div key={item} className="glass-card soft-pill">
              <Sparkles size={15} color="#00d4ff" />
              <span>{item}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
