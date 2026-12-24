import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import About from "./components/About";
import BackToTop from "./components/BackToTop";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Projects from "./components/Projects";
import ScrollProgress from "./components/ScrollProgress";
import Skills from "./components/Skills";
import { navLinks } from "./data/portfolio";
import useActiveSection from "./hooks/useActiveSection";
import useSound from "./hooks/useSound";
import useTheme from "./hooks/useTheme";

gsap.registerPlugin(ScrollTrigger);

const sectionIds = navLinks.map((l) => l.id);

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme("dark");
  const { active, scrolled } = useActiveSection(sectionIds, 480);
  const { enabled: soundEnabled, toggle: toggleSound, playTone } = useSound(false);
  const [loading, setLoading] = useState(true);
  const appRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(".hero-nebula.n1", {
        y: -70,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-nebula.n2", {
        y: 65,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={appRef}>
        <Preloader visible={loading} onComplete={() => setLoading(false)} />
        <CustomCursor />
        <ScrollProgress />

        <Navbar
          active={active}
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onNavSound={playTone}
        />

        <main>
          <Hero onHoverSound={playTone} />
          <About onHoverSound={playTone} />
          <Skills onHoverSound={playTone} />
          <Projects onHoverSound={playTone} />
          <Certifications />
          <Education />
          <Contact onHoverSound={playTone} />
        </main>

        <Footer />
        <BackToTop show={scrolled} />
      </div>
    </MotionConfig>
  );
}
