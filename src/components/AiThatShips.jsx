import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Zap } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function AiThatShips() {
  const aiProjects = PROJECTS.filter(p => p.featuredInStudio);
  const [selectedId, setSelectedId] = useState(aiProjects[0]?.id || '01');
  const current = aiProjects.find(p => p.id === selectedId) || aiProjects[0];

  return (
    <section id="studio" className="relative py-32 border-b border-white/[0.08] bg-[#070707] select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#F04B36]" />
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
                03 // EXPERIMENTAL &amp; PRODUCTION RUNTIMES
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F5F5] uppercase">
              AI THAT SHIPS
            </h2>
          </div>
          <p className="font-mono text-xs text-[#858585] tracking-widest uppercase max-w-sm lg:text-right">
            AUTONOMOUS RUNTIMES &bull; BROWSER AGENTS &bull; MULTI-PROVIDER AI SYSTEMS
          </p>
        </div>

        {/* Studio Architecture Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6">
          {/* Left Column: Project Selector Tabs */}
          <div className="lg:col-span-4 space-y-3">
            <span className="font-mono text-[11px] text-[#858585] tracking-widest uppercase block mb-4">
              SYSTEM ARCHITECTURE //
            </span>
            {aiProjects.map((p) => {
              const isSelected = p.id === selectedId;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left p-5 transition-all duration-300 rounded-xl border flex flex-col gap-2 ${
                    isSelected
                      ? 'bg-[#111111] border-[#F04B36] text-[#F5F5F5] shadow-lg'
                      : 'bg-[#090909] border-white/[0.06] text-[#858585] hover:border-white/20 hover:text-[#F5F5F5]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={isSelected ? 'text-[#F04B36] font-bold' : 'text-[#858585]'}>
                      {p.id} // SYSTEM
                    </span>
                    <span className="text-[10px] tracking-widest uppercase text-[#858585]">
                      {p.category.split('/')[0]}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#858585] line-clamp-1 font-mono">
                    {p.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Studio Showcase Canvas */}
          <div className="lg:col-span-8 bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 sm:p-10 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                {/* Visual Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-[#F04B36] tracking-[0.2em] uppercase">
                      SYSTEM SPECIFICATION // {current.id}
                    </span>
                    <h4 className="font-display text-3xl sm:text-4xl font-black text-[#F5F5F5] uppercase">
                      {current.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-auto">
                    {current.demo && (
                      <a
                        href={current.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] text-[#050505] font-bold rounded-lg font-mono text-xs tracking-widest hover:bg-[#F04B36] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>LIVE DEMO</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {current.github ? (
                      <a
                        href={current.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 rounded-lg font-mono text-xs tracking-widest text-[#F5F5F5] hover:border-[#F04B36] hover:text-[#F04B36] transition-colors bg-black/40 whitespace-nowrap shrink-0"
                      >
                        <span>SOURCE REPO</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F04B36]/30 bg-[#F04B36]/10 rounded-lg font-mono text-[11px] tracking-widest text-[#F04B36] whitespace-nowrap shrink-0">
                        IN DEVELOPMENT
                      </span>
                    )}
                  </div>
                </div>

                {/* Studio Large Graphic Preview */}
                <div className="relative aspect-[16/9] bg-[#050505] border border-white/10 rounded-xl overflow-hidden group">
                  {current.isInProgress ? (
                    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[#060606]">
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#858585] border-b border-white/[0.08] pb-3">
                        <span>{current.title} // FOUNDATION STAGE</span>
                        <span className="text-[#F04B36] font-semibold">UNDERGOING ACTIVE BUILD</span>
                      </div>
                      <div className="space-y-3 my-auto font-mono text-xs sm:text-sm text-[#A0A0A0]">
                        <p className="text-[#F5F5F5]">&gt; Supervisor &amp; model router architecture in progress</p>
                        <p>&gt; FastAPI + Pydantic verification contracts under active milestone work</p>
                        <p className="text-[#858585]">&gt; Public deployment and repository release pending completion</p>
                      </div>
                      <div className="h-8" />
                    </div>
                  ) : (
                    <>
                      <img
                        src={current.image}
                        alt={current.title}
                        className="w-full h-full object-cover object-top filter contrast-110 group-hover:scale-102 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    </>
                  )}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-xs text-[#858585] bg-black/85 backdrop-blur-md px-4 py-2 border border-white/10 rounded-lg">
                    <span className="text-[#F5F5F5] font-semibold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36]" />
                      ENGINEERING BLUEPRINT
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#F04B36]">
                      {current.statusLabel || 'PRODUCTION SYSTEM'}
                    </span>
                  </div>
                </div>

                {/* System Architecture Narrative */}
                <div className="space-y-3">
                  <h5 className="font-mono text-xs tracking-[0.2em] text-[#858585] uppercase">
                    SYSTEM OVERVIEW &amp; SCOPE
                  </h5>
                  <p className="text-base sm:text-lg text-[#F5F5F5] font-light leading-relaxed">
                    {current.description}
                  </p>
                </div>

                {/* Key Engineering Innovations */}
                <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                  <h5 className="font-mono text-xs tracking-[0.2em] text-[#858585] uppercase flex items-center gap-2">
                    <Zap size={14} className="text-[#F04B36]" />
                    CRITICAL ARCHITECTURAL PATHS
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                    {current.highlights.map((h, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#050505] border border-white/[0.08] rounded-lg space-y-2"
                      >
                        <span className="text-[#F04B36] font-bold text-[10px] block">
                          PATH 0{idx + 1}
                        </span>
                        <p className="text-[#858585] leading-relaxed text-[11px]">
                          {h}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {current.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-black border border-white/15 rounded-md font-mono text-[11px] text-[#858585] tracking-wider uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
