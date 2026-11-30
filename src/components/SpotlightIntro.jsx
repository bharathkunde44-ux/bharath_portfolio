import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SpotlightIntro({ onComplete, onPortfolioReached }) {
  // Stage 1: Falling Letters Name ("BHARATH KUNDE")
  // Stage 2: PORTFOLIO Cinematic Title & Subtitle ("AI ENGINEER • FULL-STACK DEVELOPER")
  // Stage 3: Handover to existing website
  const [stage, setStage] = useState(1);
  const [isDismissed, setIsDismissed] = useState(false);

  const handleSkip = useCallback(() => {
    setIsDismissed(true);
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

    // Sequence Timers:
    // Stage 1 (Name): 0ms -> 2100ms
    // Stage 2 (PORTFOLIO): 2100ms -> 3600ms
    // Stage 3 (Handover): 3600ms -> Enter Homepage
    const t1 = setTimeout(() => {
      setStage(2);
    }, 2100);

    const t2 = setTimeout(() => {
      if (onPortfolioReached) onPortfolioReached();
    }, 3300);

    const t3 = setTimeout(() => {
      handleSkip();
    }, 3650);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleSkip, onPortfolioReached]);

  if (isDismissed) return null;

  // Letters configuration for Stage 1: "BHARATH" and "KUNDE"
  const firstName = 'BHARATH'.split('');
  const lastName = 'KUNDE'.split('');

  return (
    <AnimatePresence>
      <motion.div
        key="spotlight-intro"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center select-none overflow-hidden"
        role="dialog"
        aria-label="Cinematic Portfolio Introduction"
      >
        {/* Soft Moving Radiant Spotlight Halo matching cinematic aesthetic */}
        <motion.div
          animate={{
            scale: stage === 1 ? [0.8, 1.2, 1.4] : [1.4, 2.0, 2.4],
            opacity: stage === 1 ? [0.35, 0.6, 0.75] : [0.75, 0.9, 1.0],
          }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
          className="absolute w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22)_0%,rgba(240,75,54,0.08)_40%,transparent_75%)] pointer-events-none blur-2xl"
        />

        {/* Subtle Background Atmosphere Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-40 pointer-events-none" />

        {/* Central Stage Container */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-5xl px-4 text-center">
          <AnimatePresence mode="wait">
            {/* STAGE 1: BHARATH KUNDE FALLING LETTERS ANIMATION */}
            {stage === 1 && (
              <motion.div
                key="stage-name"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="flex flex-col items-center justify-center space-y-6"
              >
                {/* Flashlight Indicator Dot */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.25, 1], opacity: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_25px_#ffffff] mb-2"
                />

                {/* Staggered Falling Letters with Natural Physics & Smooth Bounce */}
                <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 md:gap-x-7 py-2 overflow-visible">
                  {/* Word 1: BHARATH */}
                  <div className="flex items-center tracking-normal">
                    {firstName.map((letter, idx) => (
                      <motion.span
                        key={`fn-${idx}`}
                        initial={{
                          y: -140,
                          opacity: 0,
                          rotate: idx % 2 === 0 ? -6 : 6,
                        }}
                        animate={{
                          y: 0,
                          opacity: 1,
                          rotate: 0,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 155,
                          damping: 11,
                          mass: 0.85,
                          delay: 0.08 + idx * 0.055,
                        }}
                        className="inline-block font-display font-black text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase leading-none py-1 overflow-visible bg-gradient-to-b from-white via-[#f0f0f0] to-[#999999] bg-clip-text text-transparent drop-shadow-[0_12px_35px_rgba(255,255,255,0.3)]"
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </div>

                  {/* Word 2: KUNDE */}
                  <div className="flex items-center tracking-normal">
                    {lastName.map((letter, idx) => (
                      <motion.span
                        key={`ln-${idx}`}
                        initial={{
                          y: -140,
                          opacity: 0,
                          rotate: idx % 2 === 0 ? 5 : -5,
                        }}
                        animate={{
                          y: 0,
                          opacity: 1,
                          rotate: 0,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 155,
                          damping: 11,
                          mass: 0.85,
                          delay: 0.08 + (firstName.length + idx) * 0.055,
                        }}
                        className="inline-block font-display font-black text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase leading-none py-1 overflow-visible bg-gradient-to-b from-white via-[#f0f0f0] to-[#999999] bg-clip-text text-transparent drop-shadow-[0_12px_35px_rgba(255,255,255,0.3)]"
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Subtle Intro Tagline that fades in once name settles */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.95 }}
                  className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#858585] tracking-[0.25em] uppercase pt-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36] animate-pulse" />
                  <span>ENGINEERING PORTFOLIO</span>
                </motion.div>
              </motion.div>
            )}

            {/* STAGE 2: PORTFOLIO TITLE & SUBTITLE ANIMATION */}
            {stage === 2 && (
              <motion.div
                key="stage-portfolio"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center space-y-4"
              >
                {/* Flashlight Indicator Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.3 }}
                  className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_25px_#ffffff] mb-1"
                />

                {/* Oversized Cinematic PORTFOLIO Headline (No missing letters, zero clipping) */}
                <motion.h1
                  initial={{ opacity: 0, letterSpacing: '0.15em' }}
                  animate={{ opacity: 1, letterSpacing: '0.02em' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none py-1 overflow-visible bg-gradient-to-b from-white via-[#f5f5f5] to-[#888888] bg-clip-text text-transparent drop-shadow-[0_15px_45px_rgba(255,255,255,0.35)]"
                >
                  PORTFOLIO
                </motion.h1>

                {/* Professional Branding: Primary Statement + Supporting Line */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center space-y-1 sm:space-y-1.5 pt-1 px-4 text-center"
                >
                  {/* Primary Statement */}
                  <div className="flex items-center justify-center gap-2 sm:gap-2.5 font-display sm:font-mono font-bold text-xs xs:text-sm sm:text-base md:text-lg text-white tracking-[0.14em] sm:tracking-[0.18em] uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#F04B36] animate-pulse shrink-0" />
                    <span>I BUILD INTELLIGENCE INTO REALITY.</span>
                  </div>

                  {/* Smaller Supporting Line */}
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 font-mono text-[10px] sm:text-xs text-[#A0A0A0] tracking-wider sm:tracking-widest uppercase">
                    <span className="text-[#C0C0C0]">GENERATIVE AI</span>
                    <span className="text-[#F04B36]">&bull;</span>
                    <span className="text-[#C0C0C0]">AUTONOMOUS SYSTEMS</span>
                    <span className="text-[#F04B36]">&bull;</span>
                    <span className="text-[#C0C0C0]">FULL-STACK ENGINEERING</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Working Skip Button in Top-Right Corner */}
        <button
          onClick={handleSkip}
          className="absolute top-6 right-6 sm:top-8 sm:right-10 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-black/75 backdrop-blur-md text-xs font-mono tracking-widest text-[#D0D0D0] hover:text-white hover:border-[#F04B36] hover:bg-black/95 transition-all cursor-pointer pointer-events-auto shadow-lg"
          aria-label="Skip introductory animation"
        >
          <span className="font-semibold">SKIP</span>
          <span className="text-[10px] text-[#888888] font-sans">[ESC]</span>
          <span className="text-[#F04B36] font-bold">&rarr;</span>
        </button>

        {/* Subtle Bottom Instruction */}
        <div className="absolute bottom-6 sm:bottom-8 font-mono text-[10px] tracking-widest text-[#555555] uppercase pointer-events-none">
          PRESS ESC OR CLICK SKIP TO ENTER
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
