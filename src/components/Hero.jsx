import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, RotateCcw, Sparkles, FileText } from 'lucide-react';
import ParticlePortrait from './ParticlePortrait';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero({ isTriggered = true }) {
  const [displayText, setDisplayText] = useState('PORTFOLIO');
  const [isGlitching, setIsGlitching] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [isCrossfaded, setIsCrossfaded] = useState(false);

  // Target reference to the rendered real image for 1:1 pixel alignment
  const portraitTargetRef = useRef(null);

  // Called once ~90% of the particles arrive at their target coordinates (~1.9s)
  const handleSnap = useCallback(() => {
    setIsCrossfaded(true);
  }, []);

  // Replay particle swarm from all off-screen edges and seamless crossfade
  const handleReplay = () => {
    setIsCrossfaded(false);
    setIsGlitching(true);
    setDisplayText('BHARATH');
    setTimeout(() => {
      setDisplayText('PORTFOLIO');
      setTimeout(() => {
        setDisplayText('PORTFOLIO');
        setIsGlitching(false);
        setReplayKey((prev) => prev + 1);
      }, 300);
    }, 350);
  };

  return (
    <section
      id="home"
      className="relative h-screen min-h-[580px] max-h-screen w-full flex flex-col justify-between items-center overflow-hidden border-b border-white/[0.08] select-none bg-[#050505]"
    >
      {/* Background Ambience / Fine Grid Mask */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_45%,#000_70%,transparent_100%)] opacity-25 pointer-events-none z-0" />

      {/* FULL-SCREEN 3D PHOTOREALISTIC PARTICLE SWARM */}
      {/* Tiny particles with exact pixel colors swirl in from all off-screen edges and snap into place */}
      <motion.div
        animate={{ opacity: isCrossfaded ? 0 : 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      >
        <ParticlePortrait
          isTriggered={isTriggered}
          replayKey={replayKey}
          targetRef={portraitTargetRef}
          onSnap={handleSnap}
        />
      </motion.div>

      {/* Replay Control Pill in Top-Right Corner */}
      <div className="absolute top-20 right-6 sm:right-10 z-30 pointer-events-auto">
        <button
          onClick={handleReplay}
          className="group flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-md text-[11px] font-mono tracking-widest text-[#858585] hover:text-white hover:border-[#F04B36]/60 hover:bg-black/80 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
          title="Click to replay particle swarm & seamless photo crossfade"
        >
          <Sparkles size={12} className="text-[#F04B36] group-hover:rotate-45 transition-transform" />
          <span className="hidden sm:inline">REPLAY SWARM</span>
          <span className="sm:hidden">REPLAY</span>
          <RotateCcw size={11} className="opacity-60 group-hover:rotate-180 transition-transform duration-500" />
        </button>
      </div>

      {/* Top Spacer for fixed navbar with balanced breathing room */}
      <div className="w-full pt-12 sm:pt-14 z-10 pointer-events-none" />

      {/* Center Composition: Real High-Resolution Portrait + Seamless Crossfade */}
      <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center my-auto z-10 pointer-events-none">
        {/* Soft Radiant Spotlight Glow behind head matching reference frame 00:11 */}
        <div className="absolute top-0 sm:top-2 w-[340px] sm:w-[440px] lg:w-[500px] h-[340px] sm:h-[440px] lg:h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0.05)_45%,rgba(240,75,54,0.02)_60%,transparent_75%)] pointer-events-none blur-3xl z-0" />

        {/* CRISP REAL HIGH-RESOLUTION PHOTOGRAPH */}
        {/* The final resting state is this crisp, real photo after 0.8s seamless crossfade */}
        <div
          ref={portraitTargetRef}
          className="relative w-[210px] sm:w-[270px] md:w-[320px] lg:w-[370px] xl:w-[390px] max-h-[46vh] sm:max-h-[48vh] lg:max-h-[50vh] aspect-[714/1024] -mb-10 sm:-mb-14 md:-mb-18 lg:-mb-20 z-10 pointer-events-none"
        >
          <motion.img
            src="/images/hero_portrait.png"
            alt="Bharath Kunde — AI Engineer & Full-Stack Developer"
            initial={{ opacity: 0 }}
            animate={{ opacity: isCrossfaded ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, black 65%, black 75%, transparent 98%)',
              maskImage: 'linear-gradient(to bottom, black 65%, black 75%, transparent 98%)',
            }}
            className="w-full h-full object-cover object-top filter grayscale contrast-110 drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
            loading="eager"
          />
          {/* Subtle clean dark vignette overlay at the bottom blending into the black background behind PORTFOLIO */}
          <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent pointer-events-none" />
        </div>

        {/* Oversized Metallic Headline: PORTFOLIO Superimposed across lower chest */}
        <div className="relative z-20 w-full flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-[6.2vw] xl:text-[6.8rem] font-black tracking-[-0.03em] uppercase leading-[0.85] text-center bg-gradient-to-b from-white via-[#eeeeee] to-[#888888] bg-clip-text text-transparent drop-shadow-[0_15px_40px_rgba(0,0,0,0.95)] transition-all duration-300 pointer-events-none ${isGlitching ? 'opacity-70 blur-[1px] translate-x-1' : 'opacity-100 blur-0 translate-x-0'
              }`}
          >
            {displayText}
          </motion.h1>

          {/* Subtitle Aligned under PORTFOLIO matching frame 11s */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="w-full max-w-4xl flex items-center justify-between pt-2.5 sm:pt-3 px-2 sm:px-6 pointer-events-none"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm text-[#F5F5F5] tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#F04B36] animate-pulse" />
              <span className="font-semibold uppercase tracking-[0.2em]">GENERATIVE AI ENGINEER</span>
              <span className="text-[#858585]">&bull;</span>
              <span className="text-[#858585] uppercase tracking-[0.15em]">FULL-STACK DEVELOPER</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-[#858585] tracking-widest uppercase">
              <span>HYDERABAD, IN</span>
              <span className="text-white/20">&bull;</span>
              <span className="text-[#F04B36]">AVAILABLE FOR HIRE</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Bar / Headline, Concise Description & CTAs */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between pb-6 sm:pb-8 z-20 border-t border-white/[0.06] pt-3 sm:pt-4 pointer-events-auto gap-3 md:gap-4">
        <div className="hidden md:block max-w-lg pointer-events-none text-left">
          <p className="font-mono text-xs font-bold text-white tracking-wider uppercase mb-0.5">
            {PERSONAL_INFO.headline}
          </p>
          <p className="font-sans text-[11px] text-[#A0A0A0] leading-relaxed line-clamp-2">
            {PERSONAL_INFO.subDescription}
          </p>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3.5 mx-auto md:mx-0">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#F5F5F5] text-[#050505] font-mono text-xs tracking-[0.18em] uppercase font-bold hover:bg-[#F04B36] hover:text-white transition-all duration-300 rounded-md shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            <span>EXPLORE PROJECTS</span>
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 border border-white/20 text-[#F5F5F5] font-mono text-xs tracking-[0.18em] uppercase font-medium hover:border-[#F04B36] hover:text-[#F04B36] transition-all duration-300 bg-black/40 rounded-md"
          >
            <span>GET IN TOUCH</span>
            <ArrowUpRight size={14} />
          </a>

          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2.5 border border-white/10 text-[#A0A0A0] font-mono text-xs tracking-[0.15em] uppercase hover:text-white hover:border-[#F04B36]/60 transition-all duration-300 bg-black/40 rounded-md"
            title="Open / Download Bharath Kunde's Resume (PDF)"
          >
            <span>RESUME</span>
            <FileText size={13} className="text-[#F04B36]" />
          </a>
        </div>
      </div>
    </section>
  );
}
