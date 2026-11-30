import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SpotlightIntro({ onComplete, onPortfolioReached }) {
  const [isVisible, setIsVisible] = useState(true);

  const handleSkip = useCallback(() => {
    setIsVisible(false);
    if (onPortfolioReached) onPortfolioReached();
    if (onComplete) onComplete();
  }, [onComplete, onPortfolioReached]);

  useEffect(() => {
    // Respect user's motion preference: skip intro immediately
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      handleSkip();
      return;
    }

    // Keyboard listener: Escape, Space, or Enter immediately skips intro
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Auto-complete intro smoothly after 900ms (fast, sleek, zero waiting)
    const timer = setTimeout(() => {
      handleSkip();
    }, 900);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleSkip]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="spotlight-intro"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        onClick={handleSkip}
        className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center select-none overflow-hidden cursor-pointer"
        role="dialog"
        aria-label="Portfolio Introduction"
      >
        {/* Soft Radiant Spotlight Glow */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0.4 }}
          animate={{ scale: [0.8, 1.4, 2.0], opacity: [0.4, 0.8, 1] }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.20)_0%,rgba(240,75,54,0.08)_40%,transparent_75%)] pointer-events-none blur-2xl"
        />

        {/* Central Content */}
        <div className="relative z-10 flex flex-col items-center justify-center space-y-4 px-4 text-center">
          {/* Subtle Flashlight Pulse Dot */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_25px_#ffffff] mb-1"
          />

          {/* Full, Unclipped, Permanent PORTFOLIO Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-normal sm:tracking-tight uppercase leading-none py-1 overflow-visible drop-shadow-[0_0_40px_rgba(255,255,255,0.4)]"
          >
            PORTFOLIO
          </motion.h1>

          {/* High-Prominence Subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-xs sm:text-sm font-mono tracking-wider sm:tracking-widest uppercase pt-1"
          >
            <span className="font-bold text-white">BHARATH KUNDE</span>
            <span className="text-[#F04B36] hidden sm:inline">&bull;</span>
            <span className="text-[#B0B0B0]">GENERATIVE AI ENGINEER &bull; FULL-STACK DEVELOPER</span>
          </motion.div>
        </div>

        {/* Fully Interactive Skip Button in Top-Right Corner */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          className="absolute top-6 right-6 sm:top-8 sm:right-10 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-black/70 backdrop-blur-md text-xs font-mono tracking-widest text-[#D0D0D0] hover:text-white hover:border-[#F04B36] hover:bg-black/90 transition-all cursor-pointer pointer-events-auto shadow-lg"
          aria-label="Skip intro and view portfolio immediately"
        >
          <span className="font-semibold">SKIP</span>
          <span className="text-[10px] text-[#888888] font-sans">[ESC]</span>
          <span className="text-[#F04B36] font-bold">&rarr;</span>
        </button>

        {/* Bottom Helper Hint */}
        <div className="absolute bottom-6 sm:bottom-8 font-mono text-[10px] tracking-widest text-[#666666] uppercase pointer-events-none">
          CLICK ANYWHERE TO ENTER
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
