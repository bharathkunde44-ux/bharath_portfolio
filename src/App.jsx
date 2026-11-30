import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IntroSection from './components/IntroSection';
import WhatWeCanDo from './components/WhatWeCanDo';
import FeaturedEngineering from './components/FeaturedEngineering';
import BreakItIfYouCan from './components/BreakItIfYouCan';
import AiThatShips from './components/AiThatShips';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ThreeBackground from './components/ThreeBackground';
import SpotlightIntro from './components/SpotlightIntro';

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window !== 'undefined') {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return false;
      try {
        return !sessionStorage.getItem('intro_seen');
      } catch {
        return false;
      }
    }
    return false;
  });

  // Hero particle swarm triggers immediately from time 0 so homepage is never delayed
  const [isParticleTriggered, setIsParticleTriggered] = useState(true);

  const handlePortfolioReached = () => {
    setIsParticleTriggered(true);
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
    setIsParticleTriggered(true);
    try {
      sessionStorage.setItem('intro_seen', 'true');
    } catch {
      // Safe fallback
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Initialize smooth scrolling with Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F5F5F5] selection:bg-[#F04B36] selection:text-white">
      {/* Spotlight Preloader matching reference frames 00:00-00:07 */}
      {showIntro && (
        <SpotlightIntro
          onPortfolioReached={handlePortfolioReached}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Subtle Film Grain Filter */}
      <div className="film-grain" aria-hidden="true" />

      {/* Selective Ambient Three.js Canvas */}
      <ThreeBackground />

      {/* Main Top Navigation */}
      <Navbar />

      {/* Main Content Sections in exact Reference Video Order */}
      <main className="relative z-10">
        <Hero isTriggered={isParticleTriggered} />
        <IntroSection />
        <WhatWeCanDo />
        <FeaturedEngineering />
        <BreakItIfYouCan />
        <AiThatShips />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  );
}
