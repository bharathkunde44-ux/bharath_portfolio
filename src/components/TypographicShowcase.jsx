import React from 'react';
import { motion } from 'framer-motion';

export default function TypographicShowcase() {
  return (
    <section className="relative py-28 border-b border-white/[0.08] overflow-hidden bg-[#050505] select-none">
      {/* Background fine grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <div className="flex items-center justify-between font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36]" />
            TRANSITION // 03
          </span>
          <span>TYPOGRAPHIC SHOWCASE</span>
        </div>
      </div>

      {/* Row 1: Left-to-Right Scrolling Marquee */}
      <div className="relative flex overflow-x-hidden border-y border-white/[0.06] py-6 my-4">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          className="flex whitespace-nowrap flex-shrink-0 font-display text-7xl sm:text-8xl md:text-9xl font-black uppercase tracking-[-0.03em] text-[#F5F5F5]"
        >
          <span className="mx-6 text-stroke hover:text-[#F04B36] transition-colors cursor-default">PORTFOLIO</span>
          <span className="mx-6 text-[#F04B36]">&bull;</span>
          <span className="mx-6 hover:text-[#F04B36] transition-colors cursor-default">AI THAT SHIPS</span>
          <span className="mx-6 text-[#F04B36]">&bull;</span>
          <span className="mx-6 text-stroke hover:text-[#F04B36] transition-colors cursor-default">BUILDING INTELLIGENT SYSTEMS</span>
          <span className="mx-6 text-[#F04B36]">&bull;</span>
          <span className="mx-6 text-stroke hover:text-[#F04B36] transition-colors cursor-default">PORTFOLIO</span>
          <span className="mx-6 text-[#F04B36]">&bull;</span>
          <span className="mx-6 hover:text-[#F04B36] transition-colors cursor-default">AI THAT SHIPS</span>
          <span className="mx-6 text-[#F04B36]">&bull;</span>
          <span className="mx-6 text-stroke hover:text-[#F04B36] transition-colors cursor-default">BUILDING INTELLIGENT SYSTEMS</span>
          <span className="mx-6 text-[#F04B36]">&bull;</span>
        </motion.div>
      </div>

      {/* Row 2: Reverse Scroll Marquee with Subdued Red Accent & Outlines */}
      <div className="relative flex overflow-x-hidden border-b border-white/[0.06] py-6">
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="flex whitespace-nowrap flex-shrink-0 font-display text-7xl sm:text-8xl md:text-9xl font-black uppercase tracking-[-0.03em] text-[#858585]"
        >
          <span className="mx-6 hover:text-[#F5F5F5] transition-colors cursor-default">AUTONOMOUS AGENTS</span>
          <span className="mx-6 text-[#F04B36]">&mdash;</span>
          <span className="mx-6 text-stroke hover:text-[#F04B36] transition-colors cursor-default">ENGINEERED FOR PRODUCTION</span>
          <span className="mx-6 text-[#F04B36]">&mdash;</span>
          <span className="mx-6 hover:text-[#F5F5F5] transition-colors cursor-default">BHARATH KUNDE</span>
          <span className="mx-6 text-[#F04B36]">&mdash;</span>
          <span className="mx-6 hover:text-[#F5F5F5] transition-colors cursor-default">AUTONOMOUS AGENTS</span>
          <span className="mx-6 text-[#F04B36]">&mdash;</span>
          <span className="mx-6 text-stroke hover:text-[#F04B36] transition-colors cursor-default">ENGINEERED FOR PRODUCTION</span>
          <span className="mx-6 text-[#F04B36]">&mdash;</span>
          <span className="mx-6 hover:text-[#F5F5F5] transition-colors cursor-default">BHARATH KUNDE</span>
          <span className="mx-6 text-[#F04B36]">&mdash;</span>
        </motion.div>
      </div>

      {/* Editorial Quote Under Marquee */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center font-mono text-xs text-[#858585]">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-12 bg-[#F04B36]" />
          <span className="tracking-[0.2em] uppercase text-[#F5F5F5]">
            NO GENERIC TEMPLATES &bull; BESPOKE ARCHITECTURE
          </span>
        </div>
        <div className="md:text-right text-[11px] tracking-widest text-[#858585]">
          PRECISION SANS TYPOGRAPHY &bull; RESTLESS EXPERIMENTATION &bull; HYDERABAD, IN
        </div>
      </div>
    </section>
  );
}
