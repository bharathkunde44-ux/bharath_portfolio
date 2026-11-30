import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Cpu, Layers, Sparkles, ArrowRight } from 'lucide-react';

export default function ProjectCaseStudyModal({ project, isOpen, onClose }) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen, onClose]);

  if (!project) return null;

  const caseStudy = project.caseStudy || {};

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0c0c] border border-white/15 rounded-xl shadow-[0_25px_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden z-10"
            role="dialog"
            aria-modal="true"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#080808]/90 backdrop-blur sticky top-0 z-20">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#F04B36] font-bold tracking-widest">
                  PROJECT {project.id}
                </span>
                <span className="text-white/20">&bull;</span>
                <span className="font-mono text-[11px] text-[#A0A0A0] uppercase tracking-wider">
                  {project.category}
                </span>
                {project.isFlagship && (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase bg-[#F04B36]/15 text-[#F04B36] border border-[#F04B36]/30">
                    <Sparkles size={10} /> FLAGSHIP
                  </span>
                )}
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg border border-white/10 text-[#A0A0A0] hover:text-white hover:border-[#F04B36] hover:bg-white/5 transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body / Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8 custom-scrollbar">
              {/* Title & Tagline */}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-2">
                  {project.title}
                </h2>
                <p className="font-mono text-sm text-[#F04B36] tracking-wide">
                  {project.tagline}
                </p>
                <p className="font-sans text-sm sm:text-base text-[#D0D0D0] mt-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Action Buttons: GitHub Repo & Live Demo */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-black font-mono text-xs uppercase tracking-wider font-bold hover:bg-[#F04B36] hover:text-white transition-colors"
                  >
                    <Github size={15} />
                    <span>View GitHub Repo</span>
                  </a>
                )}
                {project.demo && project.demo !== '#' && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/20 text-white font-mono text-xs uppercase tracking-wider font-medium hover:border-[#F04B36] hover:text-[#F04B36] transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>Live Demo</span>
                  </a>
                )}
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/10 text-[#A0A0A0] font-mono text-xs uppercase tracking-wider hover:text-white transition-colors"
                >
                  <span>Discuss Project</span>
                  <ArrowRight size={13} />
                </a>
              </div>

              {/* Key Implementation Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="p-4 sm:p-5 rounded-lg bg-white/[0.02] border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white font-semibold">
                    <CheckCircle2 size={14} className="text-[#F04B36]" />
                    <span>Verified Implementation Highlights</span>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-2.5 pt-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#A0A0A0]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36] mt-2 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* The Problem Statement */}
              {caseStudy.problem && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F04B36]">
                    <AlertCircle size={14} />
                    <span>01 // The Problem</span>
                  </div>
                  <p className="font-sans text-sm text-[#C0C0C0] leading-relaxed pl-5 border-l border-white/10">
                    {caseStudy.problem}
                  </p>
                </div>
              )}

              {/* System Architecture */}
              {caseStudy.architecture && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F04B36]">
                    <Cpu size={14} />
                    <span>02 // System Architecture & Engineering Flow</span>
                  </div>
                  <div className="p-4 rounded-lg bg-[#050505] border border-white/10 font-mono text-xs text-[#D8D8D8] leading-relaxed">
                    {caseStudy.architecture}
                  </div>
                </div>
              )}

              {/* Key Engineering Decisions */}
              {caseStudy.keyDecisions && caseStudy.keyDecisions.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F04B36]">
                    <Layers size={14} />
                    <span>03 // Key Engineering Decisions & Trade-Offs</span>
                  </div>
                  <div className="grid gap-2.5 pl-5 border-l border-white/10">
                    {caseStudy.keyDecisions.map((decision, idx) => (
                      <div key={idx} className="text-xs sm:text-sm text-[#D0D0D0] leading-relaxed">
                        <span className="font-mono text-white/50 mr-2">[{idx + 1}]</span>
                        {decision}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Challenges & Solutions */}
              {(caseStudy.challenges || caseStudy.solutions) && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {caseStudy.challenges && (
                    <div className="p-4 rounded-lg bg-red-950/10 border border-red-500/20 space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-red-400 font-semibold">
                        Technical Challenge
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-[#B0B0B0] leading-relaxed">
                        {caseStudy.challenges}
                      </p>
                    </div>
                  )}
                  {caseStudy.solutions && (
                    <div className="p-4 rounded-lg bg-emerald-950/10 border border-emerald-500/20 space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                        Implemented Solution
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-[#B0B0B0] leading-relaxed">
                        {caseStudy.solutions}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Technology Stack Tags */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="font-mono text-xs uppercase tracking-widest text-[#858585]">
                  Technologies & Frameworks
                </span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-white/5 border border-white/10 font-mono text-xs text-[#D0D0D0]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-[#080808] border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#858585]">
              <span>BHARATH KUNDE &bull; VERIFIED ENGINEERING SPEC</span>
              <button
                onClick={onClose}
                className="text-white hover:text-[#F04B36] transition-colors"
              >
                CLOSE [ESC]
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
