import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SpotlightIntro({ onComplete, onPortfolioReached }) {
  const [stage, setStage] = useState(0); // 0: Spotlight beam, 1: Name reveal, 2: Scramble, 3: Handover to Hero
  const [displayText, setDisplayText] = useState('BHARATH');

  useEffect(() => {
    // Stage 1: Spotlight beam illuminates BHARATH
    const t1 = setTimeout(() => setStage(1), 300);

    // Stage 2: Scramble transition matching reference frame 00:04
    const t2 = setTimeout(() => {
      setDisplayText('PORT_TH');
      setStage(2);
    }, 1100);

    // Stage 3: Immediate seamless handover to PORTFOLIO & Particle Swarm
    const t3 = setTimeout(() => {
      if (onPortfolioReached) onPortfolioReached();
      if (onComplete) onComplete();
      setStage(3);
    }, 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, onPortfolioReached]);

  if (stage === 3) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center select-none overflow-hidden"
    >
      {/* Moving Spotlight Halo matching frame 00:00-00:02 */}
      <motion.div
        animate={{
          scale: [0.6, 1.4, 2.0],
          opacity: [0.3, 0.8, 1],
        }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
        className="absolute w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18)_0%,rgba(240,75,54,0.08)_40%,transparent_70%)] pointer-events-none blur-xl"
      />

      {/* Central Spotlight Beam Circle */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
        {/* Animated Flashlight Dot / Beam Indicator matching frame 00:00 */}
        {stage < 2 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-4 h-4 rounded-full bg-white shadow-[0_0_25px_#ffffff] mb-2"
          />
        )}

        <motion.h1
          key={displayText}
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '0.05em' }}
          transition={{ duration: 0.25 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl font-black text-[#F5F5F5] tracking-tight uppercase drop-shadow-[0_0_35px_rgba(255,255,255,0.35)]"
        >
          {displayText}
        </motion.h1>

        <p className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
          AI ENGINEER &bull; FULL-STACK DEVELOPER
        </p>
      </div>

      {/* Skip Button Top Right */}
      <button
        onClick={() => {
          if (onPortfolioReached) onPortfolioReached();
          if (onComplete) onComplete();
          setStage(3);
        }}
        className="absolute top-8 right-8 font-mono text-xs text-[#858585] hover:text-[#F04B36] tracking-widest uppercase transition-colors pointer-events-auto"
      >
        SKIP &rarr;
      </button>
    </motion.div>
  );
}
