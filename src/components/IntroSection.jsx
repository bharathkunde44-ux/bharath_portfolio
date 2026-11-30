import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function IntroSection() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const row1 = [
    'Python', 'JavaScript (ES6+)', 'Generative AI APIs', 'Playwright', 'Puppeteer', 
    'React', 'Node.js', 'Express.js', 'Gemini API', 'Groq API'
  ];
  const row2 = [
    'Browser Automation', 'Autonomous Agents', 'REST APIs', 'SQLite (WAL)', 
    'MySQL', 'MongoDB', 'Tailwind CSS', 'Git & GitHub', 'Vercel', 'FastAPI'
  ];

  return (
    <section id="intro" className="relative py-24 sm:py-32 border-b border-white/[0.08] overflow-hidden select-none bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-12 sm:mb-16">
          <span className="w-2 h-2 rounded-full bg-[#F04B36] shrink-0" />
          <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
            01 // INTRODUCTION &amp; PHILOSOPHY
          </span>
        </div>

        {/* Dual Layout: Left Column (~40%) Heading, Right Column (~60%) Content Card */}
        {/* Uses independent grid tracks with min-w-0 to guarantee ZERO overlap on all viewports */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center">
          {/* Left Column: Heading (lg:col-span-5 = ~41.7%) */}
          <div className="w-full min-w-0 lg:col-span-5 space-y-3 sm:space-y-4">
            <h2 className="font-display font-black uppercase text-3xl xs:text-4xl sm:text-5xl lg:text-[clamp(2.1rem,2.8vw,3.8rem)] xl:text-[clamp(2.4rem,3.2vw,4.25rem)] leading-[0.98] sm:leading-[0.96] tracking-tight text-[#F5F5F5] break-words">
              <span className="block">ENGINEERING</span>
              <span className="block text-white/90">APPROACH</span>
            </h2>

            <div className="h-[2px] w-16 sm:w-20 bg-[#F04B36] mt-3 sm:mt-4" />

            <p className="font-mono text-xs text-[#858585] tracking-widest uppercase pt-2 leading-relaxed max-w-md">
              PRACTICAL SYSTEMS &bull; INTENTIONAL ARCHITECTURE &bull; HUMAN-IN-THE-LOOP
            </p>
          </div>

          {/* Right Column: Sleek Content Card (lg:col-span-7 = ~58.3%) */}
          <div className="w-full min-w-0 lg:col-span-7 bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl space-y-6 relative overflow-hidden">
            {/* Top red accent corner bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#F04B36] via-[#F04B36]/40 to-transparent" />

            <div className="space-y-4 text-base sm:text-lg text-[#A0A0A0] font-light leading-relaxed">
              <p className="text-[#F5F5F5] font-normal leading-relaxed text-base sm:text-lg">
                &ldquo;{PERSONAL_INFO.shortIntro}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-[#999999] leading-relaxed">
                {PERSONAL_INFO.engineeringStory[0]}
              </p>
              <p className="text-sm sm:text-base text-[#999999] leading-relaxed">
                {PERSONAL_INFO.engineeringStory[1]}
              </p>
            </div>

            {/* Pill Tags at bottom of card */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2 sm:gap-2.5 font-mono text-xs">
              <span className="px-3 py-1 bg-black border border-white/10 rounded-full text-[#F5F5F5]">
                GENERATIVE AI ENGINEER
              </span>
              <span className="px-3 py-1 bg-black border border-white/10 rounded-full text-[#F5F5F5]">
                FULL-STACK DEVELOPER
              </span>
              <span className="px-3 py-1 bg-black border border-[#F04B36]/40 rounded-full text-[#F04B36] font-semibold">
                AUTONOMOUS BROWSER AGENTS
              </span>
              <span className="px-3 py-1 bg-black border border-white/10 rounded-full text-[#858585]">
                HYDERABAD, IN
              </span>
            </div>
          </div>
        </div>

        {/* Technology Strip Section */}
        <div className="mt-16 sm:mt-24 space-y-4 w-full">
          <div className="mb-2">
            <span className="font-mono text-[10px] text-[#858585] tracking-[0.25em] uppercase">
              PRODUCTION &bull; VERIFIED STACK //
            </span>
          </div>

          {/* Controlled Moving Marquee with Soft Linear Edge Masks */}
          {/* Edge masks prevent harsh visual clipping; reduced-motion provides accessible scrollable layout */}
          <div 
            className="w-full relative overflow-hidden py-1"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
              maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)'
            }}
          >
            {prefersReducedMotion ? (
              /* Reduced motion accessible static / scrollable layout */
              <div className="flex flex-wrap gap-2.5 py-2">
                {[...row1, ...row2].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 bg-[#090909] border border-white/10 rounded-md font-mono text-xs text-[#A0A0A0]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              /* Kinetic Continuous Marquee with Seamless Loops */
              <div className="space-y-3.5 group/marquee">
                {/* Row 1: Leftward moving tags */}
                <div className="flex overflow-hidden">
                  <motion.div
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
                    className="flex items-center gap-3.5 sm:gap-4 whitespace-nowrap shrink-0 hover:[animation-play-state:paused]"
                  >
                    {[...row1, ...row1, ...row1, ...row1].map((skill, i) => (
                      <span
                        key={i}
                        className="px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#090909] border border-white/10 rounded-md font-mono text-xs text-[#858585] tracking-wider uppercase hover:border-[#F04B36] hover:text-[#F5F5F5] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </motion.div>
                </div>

                {/* Row 2: Rightward moving tags */}
                <div className="flex overflow-hidden">
                  <motion.div
                    animate={{ x: ['-50%', '0%'] }}
                    transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
                    className="flex items-center gap-3.5 sm:gap-4 whitespace-nowrap shrink-0 hover:[animation-play-state:paused]"
                  >
                    {[...row2, ...row2, ...row2, ...row2].map((skill, i) => (
                      <span
                        key={i}
                        className="px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#090909] border border-white/10 rounded-md font-mono text-xs text-[#858585] tracking-wider uppercase hover:border-[#F04B36] hover:text-[#F5F5F5] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
