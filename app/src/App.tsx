import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import SnapshotSection from './sections/SnapshotSection';
import DomainMatrix from './sections/DomainMatrix';
import MilestonesSection from './sections/MilestonesSection';
import ProjectsSection from './sections/ProjectsSection';
import TechStackSection from './sections/TechStackSection';
import RedThreadSection from './sections/RedThreadSection';
import FooterSection from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tickerCallback);
    };
  }, []);

  return (
    <div className="relative bg-surface-void min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <SnapshotSection />
        <DomainMatrix />
        <MilestonesSection />
        <ProjectsSection />
        <TechStackSection />
        <RedThreadSection />
        <FooterSection />
      </main>
    </div>
  );
}
