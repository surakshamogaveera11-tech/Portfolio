import About from "./components/About";
import BackToTop from "./components/BackToTop";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { navLinks } from "./data/portfolio";
import useActiveSection from "./hooks/useActiveSection";
import useTheme from "./hooks/useTheme";

const sectionIds = navLinks.map((link) => link.id);

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme("light");
  const { active, scrolled } = useActiveSection(sectionIds, 420);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Navbar active={active} theme={theme} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop show={scrolled} />
    </>
  );
}
