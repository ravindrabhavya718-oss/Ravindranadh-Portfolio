import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS } from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationTimeline } from './components/EducationTimeline';
import { SkillsShowcase } from './components/SkillsShowcase';
import { ProjectsSection } from './components/ProjectsSection';
import { StrengthsSection } from './components/StrengthsSection';
import { InterestsSection } from './components/InterestsSection';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { DesktopCursor } from './components/DesktopCursor';
import { GatewayIntro } from './components/GatewayIntro';

export function App() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-42% 0px -48% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GatewayIntro />

      <a href="#main-content" className="skip-link visually-hidden">
        Skip to content
      </a>

      <DesktopCursor />

      <Header activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <EducationTimeline />
        <SkillsShowcase />
        <ProjectsSection />
        <StrengthsSection />
        <InterestsSection />
        <ConnectSection />
      </main>

      <Footer />
    </MotionConfig>
  );
}

export default App;
