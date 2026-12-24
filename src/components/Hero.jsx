import { motion } from "framer-motion";
import { ArrowRight, Code2, Mail, Sparkles } from "lucide-react";
import useTypewriter from "../hooks/useTypewriter";
import { profile } from "../data/portfolio";
import photo from "../assets/profile.jpg";
import HeroCanvas from "./HeroCanvas";
import MagneticButton from "./MagneticButton";
import SocialLinks from "./SocialLinks";
import TiltCard from "./TiltCard";

export default function Hero({ onHoverSound }) {
  const typed = useTypewriter(profile.roles, 78, 42);

  return (
    <header id="home" className="hero-section">
      <HeroCanvas />
      <div className="hero-nebula n1" aria-hidden="true" />
      <div className="hero-nebula n2" aria-hidden="true" />

      <div className="wrap hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="status-pill">
            <span className="status-dot" />
            <span>{profile.status}</span>
          </div>

          <div className="hero-kicker">Hello World · Welcome to my digital space</div>

          <h1 className="hero-name">
            <span className="grad">{profile.displayName}</span>
          </h1>

          <div className="hero-role-row">
            <span className="hero-role-static">{profile.title}</span>
            <span style={{ opacity: 0.45 }}>//</span>
            <span className="hero-role-typed">
              {typed}
              <span className="caret" />
            </span>
          </div>

          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-cta">
            <MagneticButton
              as="a"
              href="#projects"
              className="btn primary"
              onMouseEnter={() => onHoverSound?.(600)}
            >
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="btn ghost"
              onMouseEnter={() => onHoverSound?.(500)}
            >
              <Mail size={18} />
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          <SocialLinks onHoverSound={onHoverSound} />
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="orbital-stage">
            <div className="orbital-ring" aria-hidden="true" />
            <div className="orbital-ring ring-2" aria-hidden="true" />

            <motion.div
              className="floating-badge b1"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Code2 size={15} color="#00d4ff" />
              <span>React · JS · Python · MySQL</span>
            </motion.div>

            <TiltCard className="photo-frame" maxTilt={10}>
              <div className="photo-frame-inner">
                <img src={photo} alt={`Portrait of ${profile.name}`} width="800" height="800" />
              </div>
            </TiltCard>

            <motion.div
              className="floating-badge b2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles size={15} color="#c084fc" />
              <span>BCA · 8.61 CGPA</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
        <div className="scroll-mouse">
          <motion.div
            className="scroll-wheel"
            animate={{ y: [0, 12, 0], opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span>Scroll</span>
      </a>
    </header>
  );
}
