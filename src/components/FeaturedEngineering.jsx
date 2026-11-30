import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Code2, Sparkles, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectCaseStudyModal from './ProjectCaseStudyModal';

export default function FeaturedEngineering() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="relative py-32 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20 pb-8 border-b border-white/[0.08]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#F04B36] animate-pulse" />
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
                02 // SELECTED WORKS
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F5F5] uppercase">
              FEATURED ENGINEERING
            </h2>
          </div>
          <div className="space-y-1 lg:text-right">
            <p className="font-mono text-xs text-[#F04B36] tracking-widest uppercase font-semibold">
              FLAGSHIP: ERP AUTOMATION AGENT + 07 VERIFIED PRODUCTION SYSTEMS
            </p>
            <p className="font-mono text-[11px] text-[#858585] tracking-widest uppercase">
              AUTONOMOUS AI &bull; BROWSER AGENTS &bull; FULL-STACK ARCHITECTURES
            </p>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-32">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;
            const isFlagship = project.isFlagship;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative ${
                  isFlagship
                    ? 'p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] via-white/[0.01] to-transparent border border-[#F04B36]/30 shadow-[0_0_50px_rgba(240,75,54,0.06)]'
                    : ''
                }`}
              >
                {/* Thin top divider for each project */}
                <div className="w-full h-[1px] bg-white/[0.08] mb-12 flex items-center justify-between">
                  <div className="flex items-center gap-3 bg-[#050505] pr-4">
                    <span className="font-mono text-xs text-[#F04B36] tracking-[0.25em] font-bold">
                      {project.id} // 08
                    </span>
                    {isFlagship && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase bg-[#F04B36]/20 text-[#F04B36] border border-[#F04B36]/40 font-semibold">
                        <Sparkles size={11} /> FLAGSHIP PROJECT
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-[#858585] tracking-widest bg-[#050505] pl-4 uppercase hidden sm:inline">
                    {project.category}
                  </span>
                </div>

                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Visual Preview Box with Laptop Chassis */}
                  <div className={`lg:col-span-7 ${isEven ? '' : 'lg:col-start-6'}`}>
                    <div
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer relative group/img bg-[#121212] border border-white/15 p-2 sm:p-2.5 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] hover:border-[#F04B36]/50 transition-all duration-500"
                    >
                      {/* Laptop Screen Bezel */}
                      <div className="relative rounded-xl overflow-hidden bg-[#0A0A0A] aspect-[16/10]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover filter grayscale contrast-110 group-hover/img:scale-105 group-hover/img:filter-none transition-all duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 pointer-events-none" />

                        {/* Top corner technical accent */}
                        <div className="absolute top-3 left-3 px-2 py-1 bg-black/80 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#858585] tracking-widest rounded flex items-center gap-1.5">
                          <span>PROJ_{project.id}</span>
                          {isFlagship && (
                            <span className="text-[#F04B36] font-bold">&bull; PRIMARY FOCUS</span>
                          )}
                        </div>

                        <div className="absolute top-3 right-3 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#F04B36] animate-pulse" />
                          <span className="font-mono text-[10px] text-[#F5F5F5] bg-black/80 px-2 py-1 border border-white/10 rounded">
                            DEPLOYED
                          </span>
                        </div>

                        {/* Interactive Click to Read Case Study overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-mono text-xs font-bold uppercase tracking-wider shadow-lg">
                            <BookOpen size={14} /> Open Case Study
                          </span>
                        </div>
                      </div>

                      {/* Laptop Lower Lip / Notch Accent */}
                      <div className="mt-1.5 flex items-center justify-between px-3 py-1 font-mono text-[10px] text-[#858585]">
                        <span className="truncate pr-4 text-[#A0A0A0]">{project.tagline}</span>
                        <span className="text-[#F04B36] shrink-0 font-bold uppercase tracking-wider">
                          CLICK FOR ARCHITECTURE &rsaquo;
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`lg:col-span-5 space-y-6 ${isEven ? '' : 'lg:col-start-1'}`}>
                    <div className="space-y-2">
                      <span className="font-mono text-xs tracking-[0.25em] text-[#F04B36] uppercase block font-semibold">
                        {project.category}
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#F5F5F5] uppercase">
                        {project.title}
                      </h3>
                      <p className="font-mono text-sm text-[#A0A0A0] tracking-wide">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed font-light">
                      {project.description}
                    </p>

                    {/* Highlights bullet points */}
                    <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                      {project.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs font-mono text-[#A0A0A0]">
                          <span className="text-[#F04B36] mt-0.5 font-bold">&rsaquo;</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technology Stack Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-[#111111] border border-white/10 font-mono text-[11px] text-[#A0A0A0] tracking-wider uppercase hover:border-[#F04B36]/50 hover:text-[#F5F5F5] transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Links: Case Study Modal Button + GitHub */}
                    <div className="flex flex-wrap items-center gap-4 pt-3 font-mono text-xs tracking-[0.15em] uppercase">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black font-bold hover:bg-[#F04B36] hover:text-white transition-all duration-300 rounded shadow-md group/btn"
                      >
                        <BookOpen size={13} />
                        <span>VIEW CASE STUDY</span>
                        <ArrowUpRight
                          size={13}
                          className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                        />
                      </button>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-white/20 text-[#D0D0D0] hover:text-white hover:border-[#F04B36] transition-colors rounded group/link"
                        >
                          <Github size={14} />
                          <span>REPO</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Deep-Dive Case Study Modal */}
      <ProjectCaseStudyModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
