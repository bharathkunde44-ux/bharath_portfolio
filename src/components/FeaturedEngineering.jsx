import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Code2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function FeaturedEngineering() {
  return (
    <section id="work" className="relative py-32 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-24 pb-8 border-b border-white/[0.08]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#F04B36]" />
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
                02 // SELECTED WORKS
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F5F5] uppercase">
              FEATURED ENGINEERING
            </h2>
          </div>
          <p className="font-mono text-xs text-[#858585] tracking-widest uppercase max-w-sm lg:text-right">
            08 PRODUCTION SYSTEMS &bull; AUTONOMOUS AI &bull; FULL-STACK ARCHITECTURES
          </p>
        </div>

        {/* Projects List with Alternating Large Visual Previews */}
        <div className="space-y-36">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                {/* Thin top divider for each project */}
                <div className="w-full h-[1px] bg-white/[0.08] mb-12 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#F04B36] tracking-[0.25em] bg-[#050505] pr-4">
                    {project.id} // 08
                  </span>
                  <span className="font-mono text-xs text-[#858585] tracking-widest bg-[#050505] pl-4 uppercase hidden sm:inline">
                    {project.category}
                  </span>
                </div>

                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                  isEven ? '' : 'lg:grid-flow-dense'
                }`}>
                  {/* Large Visual Preview Box with Laptop Chassis matching frame 26s */}
                  <div className={`lg:col-span-7 ${isEven ? '' : 'lg:col-start-6'}`}>
                    <div className="relative group/img bg-[#121212] border border-white/15 p-2 sm:p-2.5 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] hover:border-white/30 transition-all duration-500">
                      {/* Laptop Screen Bezel */}
                      <div className="relative rounded-xl overflow-hidden bg-[#0A0A0A] aspect-[16/10]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover filter grayscale contrast-110 group-hover/img:scale-105 group-hover/img:filter-none transition-all duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

                        {/* Top corner technical accent */}
                        <div className="absolute top-3 left-3 px-2 py-1 bg-black/80 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#858585] tracking-widest rounded">
                          PROJ_{project.id}
                        </div>

                        <div className="absolute top-3 right-3 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#F04B36] animate-pulse" />
                          <span className="font-mono text-[10px] text-[#F5F5F5] bg-black/80 px-2 py-1 border border-white/10 rounded">
                            DEPLOYED
                          </span>
                        </div>
                      </div>

                      {/* Laptop Lower Lip / Notch Accent */}
                      <div className="mt-1.5 flex items-center justify-between px-3 py-1 font-mono text-[10px] text-[#858585]">
                        <span className="truncate pr-4 text-[#858585]">{project.tagline}</span>
                        <span className="text-[#F04B36] shrink-0 font-bold uppercase tracking-wider">
                          INDEX // {project.id}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`lg:col-span-5 space-y-6 ${isEven ? '' : 'lg:col-start-1'}`}>
                    <div className="space-y-3">
                      <span className="font-mono text-xs tracking-[0.25em] text-[#F04B36] uppercase block">
                        {project.category}
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#F5F5F5] uppercase">
                        {project.id} &mdash; {project.title}
                      </h3>
                      <p className="font-mono text-sm text-[#858585] tracking-wide">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-base text-[#858585] leading-relaxed font-light">
                      {project.description}
                    </p>

                    {/* Highlights bullet points */}
                    <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                      {project.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs font-mono text-[#858585]">
                          <span className="text-[#F04B36] mt-0.5">&rsaquo;</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technology Stack Tags */}
                    <div className="flex flex-wrap gap-2 pt-3">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-[#111111] border border-white/10 font-mono text-[11px] text-[#858585] tracking-wider uppercase hover:border-[#F04B36]/50 hover:text-[#F5F5F5] transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-6 pt-4 font-mono text-xs tracking-[0.15em] uppercase">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[#F5F5F5] hover:text-[#F04B36] transition-colors group/link"
                      >
                        <Github size={14} />
                        <span>VIEW REPO</span>
                        <ArrowUpRight size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>

                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 text-[#858585] hover:text-[#F5F5F5] transition-colors group/link"
                      >
                        <Code2 size={14} />
                        <span>ARCHITECTURE</span>
                        <ArrowUpRight size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
