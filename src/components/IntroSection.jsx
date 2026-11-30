import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function IntroSection() {
  const row1 = [
    'Python', 'JavaScript (ES6+)', 'Generative AI APIs', 'Playwright', 'Puppeteer', 
    'React', 'Node.js', 'Express.js', 'Gemini API', 'Groq API'
  ];
  const row2 = [
    'Browser Automation', 'Autonomous Agents', 'REST APIs', 'SQLite (WAL)', 
    'MySQL', 'MongoDB', 'Tailwind CSS', 'Git & GitHub', 'Vercel', 'FastAPI'
  ];

  return (
    <section id="intro" className="relative py-32 border-b border-white/[0.08] overflow-hidden select-none bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-16">
          <span className="w-2 h-2 rounded-full bg-[#F04B36]" />
          <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
            01 // INTRODUCTION &amp; PHILOSOPHY
          </span>
        </div>

        {/* Dual Layout: 'Intro' Title Left, Sleek Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Big 'Intro' Title Left */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-[-0.03em] text-[#F5F5F5] uppercase">
              ENGINEERING APPROACH
            </h2>
            <div className="h-[2px] w-20 bg-[#F04B36] mt-4" />
            <p className="font-mono text-xs text-[#858585] tracking-widest uppercase pt-2">
              PRACTICAL SYSTEMS &bull; INTENTIONAL ARCHITECTURE &bull; HUMAN-IN-THE-LOOP
            </p>
          </div>

          {/* Sleek Dark Card Right */}
          <div className="lg:col-span-7 bg-[#0c0c0c] border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden">
            {/* Top red accent corner bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#F04B36] via-[#F04B36]/40 to-transparent" />

            <div className="space-y-4 text-base sm:text-lg text-[#A0A0A0] font-light leading-relaxed">
              <p className="text-[#F5F5F5] font-normal leading-relaxed">
                &ldquo;{PERSONAL_INFO.shortIntro}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-[#888888] leading-relaxed">
                {PERSONAL_INFO.engineeringStory[0]}
              </p>
              <p className="text-sm sm:text-base text-[#888888] leading-relaxed">
                {PERSONAL_INFO.engineeringStory[1]}
              </p>
            </div>

            {/* Pill Tags at bottom of card */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2.5 font-mono text-xs">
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

        {/* Floating / Kinetic Moving Tech Tags Cloud */}
        <div className="mt-20 space-y-4 overflow-hidden -mx-6 md:-mx-12">
          <div className="px-6 md:px-12 mb-2">
            <span className="font-mono text-[10px] text-[#858585] tracking-[0.25em] uppercase">
              PRODUCTION &bull; VERIFIED STACK //
            </span>
          </div>
          {/* Row 1: Leftward moving tags */}
          <div className="flex overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="flex items-center gap-4 whitespace-nowrap shrink-0"
            >
              {[...row1, ...row1, ...row1].map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-[#090909] border border-white/10 rounded-md font-mono text-xs text-[#858585] tracking-wider uppercase hover:border-[#F04B36] hover:text-[#F5F5F5] transition-colors"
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
              transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
              className="flex items-center gap-4 whitespace-nowrap shrink-0"
            >
              {[...row2, ...row2, ...row2].map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-[#090909] border border-white/10 rounded-md font-mono text-xs text-[#858585] tracking-wider uppercase hover:border-[#F04B36] hover:text-[#F5F5F5] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
