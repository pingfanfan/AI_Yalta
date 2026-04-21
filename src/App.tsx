import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HeroSection from './sections/HeroSection';
import AgentsSection from './sections/AgentsSection';
import TopicsSection from './sections/TopicsSection';
import ResolutionsSection from './sections/ResolutionsSection';
import FooterSection from './sections/FooterSection';
import ParticlesCanvas from './components/ParticlesCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as any);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    }
  };

  return (
    <div className="relative">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Particles canvas */}
      <ParticlesCanvas />

      {/* Fixed navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 flex items-center justify-between"
        style={{
          background: 'linear-gradient(180deg, rgba(10,22,40,0.9) 0%, rgba(10,22,40,0) 100%)',
        }}
      >
        <button
          onClick={() => scrollToSection('hero')}
          className="font-heading font-black text-yalta-bone text-lg tracking-tight hover:text-yalta-red transition-colors"
        >
          AI YALTA<span className="text-yalta-red">2026</span>
        </button>

        <div className="hidden sm:flex items-center gap-6">
          <button
            onClick={() => scrollToSection('agents')}
            className="font-mono text-xs text-yalta-grey hover:text-yalta-bone transition-colors uppercase tracking-wider"
          >
            势力
          </button>
          <button
            onClick={() => scrollToSection('debate')}
            className="font-mono text-xs text-yalta-grey hover:text-yalta-bone transition-colors uppercase tracking-wider"
          >
            交锋
          </button>
          <button
            onClick={() => scrollToSection('resolutions')}
            className="font-mono text-xs text-yalta-grey hover:text-yalta-bone transition-colors uppercase tracking-wider"
          >
            决议
          </button>
          <div className="w-px h-4 bg-yalta-grey/30" />
          <div className="font-mono text-[10px] text-yalta-red animate-pulse-glow">
            ● LIVE
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <AgentsSection />
        <TopicsSection />
        <ResolutionsSection />
        <FooterSection />
      </main>
    </div>
  );
}
