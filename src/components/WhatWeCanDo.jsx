import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Sparkles, ExternalLink, Github, Code2, Layers } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

export default function WhatWeCanDo() {
  // Default to expanding 001 so visitors immediately discover the interactive depth
  const [expandedId, setExpandedId] = useState('001');

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="relative py-28 sm:py-32 border-b border-white/[0.08] select-none bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-12 sm:mb-16">
          <span className="w-2 h-2 rounded-full bg-[#F04B36] shrink-0" />
          <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
            02 // CORE CAPABILITIES &amp; SPECIALIZATION
          </span>
        </div>

        {/* 2-Column Responsive Layout: Expandable Capabilities Left (7 cols), Sticky Editorial Heading Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Mobile Heading (shows first on mobile/tablet) */}
          <div className="lg:hidden space-y-4 mb-2">
            <h2 className="font-display text-4xl xs:text-5xl sm:text-6xl font-black uppercase text-[#F5F5F5] leading-[0.95] tracking-tight">
              WHAT I <span className="text-[#F04B36]">BUILD.</span>
            </h2>
            <div className="h-[2px] w-16 bg-[#F04B36]" />
            <p className="font-mono text-xs text-[#A0A0A0] tracking-widest uppercase leading-relaxed">
              TURNING IDEAS INTO INTELLIGENT, WORKING SYSTEMS.
            </p>
          </div>

          {/* Interactive Expandable Capabilities List on Left (7 columns) */}
          <div className="w-full min-w-0 lg:col-span-7 space-y-3.5">
            {CAPABILITIES.map((cap) => {
              const isExpanded = expandedId === cap.id;

              return (
                <div
                  key={cap.id}
                  className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isExpanded
                      ? 'bg-[#0e0e0e] border-[#F04B36]/50 shadow-[0_10px_35px_rgba(240,75,54,0.06)]'
                      : 'bg-[#090909] border-white/[0.08] hover:border-white/20 hover:bg-[#0c0c0c]'
                  }`}
                >
                  {/* Clickable Header Bar */}
                  <button
                    onClick={() => toggleExpand(cap.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isExpanded}
                  >
                    <div className="space-y-1.5 sm:space-y-2 pr-2">
                      <div className="flex items-center gap-2.5 sm:gap-3 font-mono text-xs">
                        <span
                          className={`font-bold tracking-wider transition-colors ${
                            isExpanded ? 'text-[#F04B36]' : 'text-[#858585]'
                          }`}
                        >
                          {cap.number} //
                        </span>
                        <h3
                          className={`font-display text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight transition-colors ${
                            isExpanded ? 'text-white' : 'text-[#F5F5F5] group-hover:text-white'
                          }`}
                        >
                          {cap.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#999999] pl-7 sm:pl-9 font-light leading-relaxed">
                        {cap.description}
                      </p>
                    </div>

                    {/* Expand/Collapse Toggle Indicator */}
                    <div className="pt-1 shrink-0">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isExpanded
                            ? 'bg-[#F04B36] border-[#F04B36] text-white rotate-180'
                            : 'border-white/10 text-[#858585] group-hover:border-white/30 group-hover:text-white rotate-0'
                        }`}
                      >
                        <ChevronDown size={15} />
                      </div>
                    </div>
                  </button>

                  {/* Expandable Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key={`content-${cap.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-white/[0.06] space-y-5">
                          {/* Detailed Engineering Description */}
                          <div className="space-y-1.5 pt-2">
                            <span className="font-mono text-[10px] text-[#F04B36] uppercase tracking-widest font-semibold block">
                              ENGINEERING EXECUTION
                            </span>
                            <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed font-sans">
                              {cap.details}
                            </p>
                          </div>

                          {/* Relevant Technology Stack */}
                          <div className="space-y-2">
                            <span className="font-mono text-[10px] text-[#858585] uppercase tracking-widest block">
                              SUPPORTED TECHNOLOGIES &amp; PROTOCOLS
                            </span>
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {cap.tech.map((t) => (
                                <span
                                  key={t}
                                  className="px-2.5 py-1 bg-[#141414] border border-white/10 font-mono text-[11px] text-[#D0D0D0] rounded tracking-wide"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Related Real Verified Project Callout */}
                          {cap.relatedProject && (
                            <div className="p-3.5 sm:p-4 rounded-xl bg-black/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="space-y-0.5">
                                <div className="flex items-center gap-2 font-mono text-[11px] text-[#858585]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36]" />
                                  <span>RELATED REAL PROJECT</span>
                                  <span>&bull;</span>
                                  <span className="text-[#F04B36] font-semibold">
                                    PROJ {cap.relatedProject.id}
                                  </span>
                                </div>
                                <h4 className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
                                  {cap.relatedProject.name}
                                </h4>
                                <p className="font-sans text-[11px] text-[#888888]">
                                  {cap.relatedProject.category}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 pt-1 sm:pt-0">
                                <a
                                  href={cap.relatedProject.link}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-black font-mono text-xs font-bold uppercase rounded hover:bg-[#F04B36] hover:text-white transition-colors"
                                >
                                  <span>VIEW WORK</span>
                                  <ArrowUpRight size={13} />
                                </a>

                                {cap.relatedProject.github && (
                                  <a
                                    href={cap.relatedProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 border border-white/10 text-[#858585] hover:text-white hover:border-white/40 rounded transition-colors"
                                    title="View Source on GitHub"
                                  >
                                    <Github size={15} />
                                  </a>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Giant Editorial 'WHAT I BUILD.' on Right (5 columns, Sticky) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-36 space-y-5 pl-2">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-black uppercase text-[#F5F5F5] leading-[0.88] tracking-tight">
              WHAT I<br />
              <span className="text-[#F04B36]">BUILD.</span>
            </h2>

            <div className="h-[2px] w-20 bg-[#F04B36] my-6" />

            <p className="font-mono text-xs sm:text-sm text-[#A0A0A0] tracking-widest uppercase leading-relaxed max-w-sm">
              TURNING IDEAS INTO INTELLIGENT, WORKING SYSTEMS.
            </p>

            <div className="pt-6 border-t border-white/[0.08] space-y-2 font-mono text-xs text-[#777777]">
              <div className="flex items-center gap-2 text-[#C0C0C0]">
                <Sparkles size={13} className="text-[#F04B36]" />
                <span className="font-semibold uppercase tracking-wider">PRACTICAL ENGINEERING</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#777777]">
                Click any capability to inspect verified architectural execution, technical frameworks, and related production codebases.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
