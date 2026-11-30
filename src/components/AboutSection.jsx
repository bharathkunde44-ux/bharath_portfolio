import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap, Compass, Terminal, FileText, Sparkles, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES, EDUCATION_EXPERIENCE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 border-b border-white/[0.08] bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 pb-8 border-b border-white/[0.08]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#F04B36] animate-pulse" />
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
                04 // ABOUT &amp; SKILLS
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#F5F5F5] uppercase">
              ENGINEERING PROFILE
            </h2>
          </div>
          <div className="space-y-1 md:text-right">
            <p className="font-mono text-xs text-[#F04B36] tracking-widest uppercase font-semibold">
              HONEST CAPABILITY MATRIX &bull; ZERO FABRICATED PERCENTAGES
            </p>
            <p className="font-mono text-[11px] text-[#858585] tracking-widest uppercase">
              B.TECH CSE (AIML) &bull; GEN AI &bull; BROWSER AGENTS &bull; FULL-STACK
            </p>
          </div>
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Authentic Engineering Story, Academic Foundation, Milestones */}
          <div className="lg:col-span-5 space-y-10">
            {/* Engineering Narrative */}
            <div className="space-y-5 text-base sm:text-lg text-[#A0A0A0] font-light leading-relaxed">
              <p className="text-white font-normal leading-relaxed">
                I am a Computer Science &amp; Artificial Intelligence (AIML) developer driven by building software that bridges experimental AI models and deterministic production systems.
              </p>
              <p className="text-[#999999] leading-relaxed text-sm sm:text-base">
                Rather than treating AI as a mere chatbot interface, I design autonomous workflows where agents monitor real-world state, parse unstructured information, trigger verification checks, and assist humans in closing the loop.
              </p>
              <p className="text-[#999999] leading-relaxed text-sm sm:text-base">
                My objective is to secure high-impact Generative AI engineering roles, contribute to intelligent agent architectures, and build software systems that turn complex, high-friction problems into automated products.
              </p>
            </div>

            {/* Academic Foundation Card */}
            <div className="p-6 bg-[#0c0c0c] border border-white/10 rounded-xl space-y-4">
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#F04B36] tracking-widest uppercase font-semibold">
                <GraduationCap size={17} />
                <span>ACADEMIC FOUNDATION</span>
              </div>
              <div>
                <h4 className="text-xl font-display font-black text-[#F5F5F5] uppercase">
                  {EDUCATION_EXPERIENCE.education.degree}
                </h4>
                <p className="font-mono text-xs text-[#F04B36] mt-1 font-medium">
                  {EDUCATION_EXPERIENCE.education.major}
                </p>
                <p className="font-sans text-xs text-[#858585] mt-1">
                  {EDUCATION_EXPERIENCE.education.institution}
                </p>
                <p className="font-mono text-[11px] text-[#666666] mt-0.5">
                  {EDUCATION_EXPERIENCE.education.location}
                </p>
              </div>

              {/* Core Academic Focus */}
              <div className="pt-3 border-t border-white/[0.08] space-y-1.5">
                <span className="font-mono text-[10px] text-[#858585] uppercase tracking-wider block">
                  Core Foundations
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {EDUCATION_EXPERIENCE.education.focus.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-mono text-[#A0A0A0]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36]/60 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Achievements & Milestones */}
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase block font-semibold">
                NOTABLE MILESTONES //
              </span>
              <div className="space-y-3 font-mono text-xs">
                {EDUCATION_EXPERIENCE.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 border-l-2 border-[#F04B36] bg-[#0c0c0c] rounded-r-lg space-y-1 border border-white/5"
                  >
                    <div className="flex items-center justify-between text-[#F5F5F5] font-semibold">
                      <span>{m.title}</span>
                      <span className="text-[#F04B36] text-[10px] tracking-wider uppercase font-bold">
                        {m.badge}
                      </span>
                    </div>
                    <p className="text-[#858585] text-xs font-sans leading-relaxed pt-0.5">
                      {m.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume Callout Link */}
            <div className="p-6 bg-gradient-to-br from-[#0e0e0e] to-[#080808] border border-[#F04B36]/30 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-[#F04B36] font-mono text-xs tracking-wider uppercase font-bold">
                <FileText size={15} />
                <span>CURRICULUM VITAE</span>
              </div>
              <p className="font-sans text-xs text-[#999999] leading-relaxed">
                Detailed technical transcript, academic credentials, verified projects, and contact points.
              </p>
              <div className="pt-1">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F04B36] text-white font-mono text-xs tracking-widest uppercase font-bold hover:bg-white hover:text-black transition-colors rounded shadow-md"
                >
                  <FileText size={14} />
                  <span>VIEW RESUME (PDF)</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 6 Technical Categories (No fake percentages) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase font-semibold block">
                TECHNICAL CAPABILITIES &bull; 06 DOMAINS //
              </span>
              <span className="font-mono text-[11px] text-[#A0A0A0]">
                EVALUATED BY RELEVANCE &amp; DEPTH
              </span>
            </div>

            <div className="space-y-5">
              {SKILL_CATEGORIES.map((cat) => (
                <div
                  key={cat.category}
                  className="p-5 sm:p-6 bg-[#0c0c0c] border border-white/10 hover:border-white/20 transition-all rounded-xl space-y-3.5 group/cat"
                >
                  <div className="flex items-center justify-between font-mono text-xs pb-1 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#F04B36] font-bold">
                        {cat.code}
                      </span>
                      <h4 className="text-[#F5F5F5] font-bold tracking-wider uppercase text-sm">
                        {cat.category}
                      </h4>
                    </div>
                    <span className="text-[#666666] text-[11px] hidden sm:inline">
                      {cat.skills.length} VERIFIED SKILLS
                    </span>
                  </div>

                  <p className="font-sans text-xs text-[#858585]">
                    {cat.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-2.5 rounded bg-[#070707] border border-white/[0.08] hover:border-[#F04B36]/50 transition-colors flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-white tracking-wide">
                            {skill.name}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded ${
                              skill.level === 'Proficient'
                                ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20'
                                : skill.level === 'Working Knowledge'
                                ? 'bg-amber-950/40 text-amber-400 border border-amber-500/20'
                                : 'bg-white/5 text-[#858585] border border-white/10'
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <span className="font-sans text-[11px] text-[#777777] mt-1 line-clamp-1">
                          {skill.highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
