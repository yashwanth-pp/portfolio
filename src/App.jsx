import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NAV_ITEMS } from './data/portfolioData';
import { HomeSection } from './pages/HomeSection';
import { AboutSection } from './pages/AboutSection';
import { SkillsSection } from './pages/SkillsSection';
import { EducationSection } from './pages/EducationSection';
import { CertificatesSection } from './pages/CertificatesSection';
import { ProjectsSection } from './pages/ProjectsSection';
import { ContactSection } from './pages/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const scrollProgressBarRef = useRef(null);

  const handleNavigate = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveSection(id);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  useEffect(() => {
    let frameId = 0;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateScrollState = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        if (scrollProgressBarRef.current) {
          scrollProgressBarRef.current.style.transform = `scaleX(${progress})`;
        }

        const hero = document.getElementById('home');
        if (hero) {
          const parallaxOffset = motionPreference.matches ? 0 : -Math.min(scrollTop * 0.12, 50);
          hero.style.setProperty('--hero-parallax-y', `${parallaxOffset}px`);
        }

        const probe = scrollTop + window.innerHeight * 0.3;
        let current = 'home';

        for (const item of NAV_ITEMS) {
          const section = document.getElementById(item.id);
          if (section && section.offsetTop <= probe) {
            current = item.id;
          }
        }

        if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 40) {
          current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
        }

        setActiveSection((active) => (active === current ? active : current));
      });
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div ref={scrollProgressBarRef} className="scroll-progress__bar" />
      </div>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="page-transition">
        <HomeSection onNavigate={handleNavigate} />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <CertificatesSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer activeSection={activeSection} onNavigate={handleNavigate} />
    </>
  );
}
