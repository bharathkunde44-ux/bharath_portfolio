import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap, Compass, Terminal, FileText } from 'lucide-react';
import { PERSONAL_INFO, TECH_STACK } from '../data/portfolioData';

export default function AboutSection() {
  const categories = [
    { name: "Core & AI Systems", items: ["Python", "AI APIs", "Autonomous Agents", "Prompt Engineering", "NLP"] },
    { name: "Frontend & Creative", items: ["JavaScript (ES6+)", "React", "Three.js", "Tailwind CSS", "HTML5 / CSS3"] },
    { name: "Backend & Systems", items: ["Node.js", "Express", "REST APIs", "FastAPI", "WebSockets"] },
    { name: "Databases & Storage", items: ["SQLite", "MySQL", "MongoDB", "JSON Storage"] },
    { name: "DevOps & Tools", items: ["Git", "GitHub", "Playwright", "Puppeteer", "VS Code"] }
  ];

  return (
    <section id="about" className="relative py-32 border-b border-white/[0.08] bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 pb-8 border-b border-white/[0.08]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#F04B36]" />
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
                06 // ABOUT &amp; CAPABILITIES
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#F5F5F5] uppercase">
              ENGINEERING JOURNEY
            </h2>
          </div>
          <p className="font-mono text-xs text-[#858585] tracking-widest uppercase max-w-xs">
            TECHNICAL REPERTOIRE &bull; ACADEMIC FOUNDATIONS &bull; METHODOLOGY
          </p>
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Narrative, Education, Milestones */}
          <div className="lg:col-span-6 space-y-12">
            <div className="space-y-6 text-lg sm:text-xl text-[#858585] font-light leading-relaxed">
              <p className="text-[#F5F5F5]">
                I am a Computer Science &amp; Artificial Intelligence (AIML) engineer driven by building software that bridges experimental AI models and deterministic production systems.
              </p>
              <p>
                My focus centers on autonomous cognitive architectures: creating intelligent agents capable of perceiving environment state, decomposing tasks into executable dependency graphs, utilizing tools, and self-correcting via verification loops.
              </p>
            </div>

            {/* Academic Foundation Card */}
            <div className="p-6 bg-[#0A0A0A] border border-white/10 space-y-4">
              <div className="flex items-center gap-3 font-mono text-xs text-[#F04B36] tracking-widest uppercase">
                <GraduationCap size={16} />
                <span>ACADEMIC SPECIALIZATION</span>
              </div>
              <div>
                <h4 className="text-xl font-display font-bold text-[#F5F5F5]">
                  Bachelor of Technology (B.Tech)
                </h4>
                <p className="font-mono text-xs text-[#858585] mt-1">
                  Computer Science and Engineering &bull; Artificial Intelligence &amp; Machine Learning (AIML)
                </p>
                <p className="font-mono text-xs text-[#858585]/70 mt-0.5">
                  Aurora Higher Education and Research Academy (Deemed to be University), Hyderabad
                </p>
              </div>
            </div>

            {/* Verified Achievements */}
            <div className="space-y-4">
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase block">
                NOTABLE MILESTONES //
              </span>
              <div className="space-y-3 font-mono text-xs">
                <div className="p-4 border-l-2 border-[#F04B36] bg-[#0A0A0A] space-y-1">
                  <div className="flex items-center justify-between text-[#F5F5F5] font-semibold">
                    <span>Technical Presentation Winner</span>
                    <span className="text-[#F04B36]">INSTITUTIONAL LEVEL</span>
                  </div>
                  <p className="text-[#858585] text-[11px]">
                    Awarded Best Presentation for &ldquo;Cineworld Frontend Architecture &amp; Stream Optimization&rdquo;.
                  </p>
                </div>

                <div className="p-4 border-l-2 border-white/20 bg-[#0A0A0A] space-y-1">
                  <div className="flex items-center justify-between text-[#F5F5F5] font-semibold">
                    <span>Smart India Hackathon (SIH)</span>
                    <span className="text-[#858585]">NATIONAL INITIATIVE</span>
                  </div>
                  <p className="text-[#858585] text-[11px]">
                    Engineered KarigarX: AI-driven multimodal cataloging and market linkage platform for Indian artisans.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Skills & Technologies (NO Fake Percentages) */}
          <div className="lg:col-span-6 space-y-8">
            <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase block">
              TECHNICAL PROFICIENCY MATRIX //
            </span>

            <div className="space-y-6">
              {categories.map((cat, idx) => (
                <div
                  key={cat.name}
                  className="p-6 bg-[#0A0A0A] border border-white/10 hover:border-white/20 transition-colors space-y-4"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#F5F5F5] font-bold tracking-wider uppercase">
                      {cat.name}
                    </span>
                    <span className="text-[#F04B36]">0{idx + 1}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-[#050505] border border-white/[0.08] font-mono text-xs text-[#858585] hover:text-[#F5F5F5] hover:border-[#F04B36]/60 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Resume Callout Link */}
            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-[#0A0A0A] border border-[#F04B36]/30">
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#F04B36] tracking-widest uppercase">
                  VERIFIED CURRICULUM VITAE
                </span>
                <p className="font-display text-lg font-bold text-[#F5F5F5]">
                  Comprehensive Resume &amp; Technical Transcripts
                </p>
              </div>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F04B36] text-white font-mono text-xs tracking-widest uppercase font-bold hover:bg-white hover:text-black transition-colors"
              >
                <FileText size={14} />
                <span>DOWNLOAD PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
