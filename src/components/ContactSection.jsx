import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative pt-32 pb-16 bg-[#050505] overflow-hidden select-none">
      {/* Background Subtle Red Ambience */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F04B36]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Tag matching frame 38s */}
        <div className="flex items-center gap-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black border border-white/10 rounded-full font-mono text-[11px] text-[#858585] tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36] animate-pulse" />
            <span>AVAILABLE FOR ARCHITECTURE &amp; ADVISORY</span>
          </div>
        </div>

        {/* Dual Layout (matching frame 38s): Big Headline Left, Sleek Contact Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-20 border-b border-white/[0.08]">
          {/* Left Column: Big Headline */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[4rem] font-black tracking-[-0.03em] text-[#F5F5F5] uppercase leading-[0.96]">
              LET&apos;S BUILD<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F04B36] to-[#ff7a59]">INTELLIGENT</span><br />
              SYSTEMS.
            </h2>

            <div className="h-[2px] w-16 bg-[#F04B36]" />

            <p className="font-mono text-sm sm:text-base text-[#858585] font-light leading-relaxed max-w-lg">
              Available for AI architecture consulting, autonomous agent design, and enterprise RAG infrastructure reviews.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs tracking-[0.2em] uppercase font-bold">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Project%20Inquiry%20via%20Portfolio`}
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#F04B36] text-white hover:bg-[#F5F5F5] hover:text-[#050505] transition-all duration-300 rounded-md"
              >
                <span>SCHEDULE CALL</span>
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/20 text-[#F5F5F5] hover:border-[#F04B36] hover:text-[#F04B36] transition-all duration-300 bg-black/40 rounded-md"
              >
                {copied ? <Check size={14} className="text-[#F04B36]" /> : <Copy size={14} />}
                <span>{copied ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Sleek Terminal Card (matching frame 38s) */}
          <div className="lg:col-span-6 bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden">
            {/* Top red accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#F04B36] to-transparent" />

            <div className="space-y-1">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#858585] uppercase block">
                EMAIL
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-mono text-base text-[#F5F5F5] hover:text-[#F04B36] transition-colors"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/[0.06]">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#858585] uppercase block">
                BASED IN
              </span>
              <p className="font-mono text-sm text-[#F5F5F5]">
                Global / Remote &bull; Hyderabad, India
              </p>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/[0.06]">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#858585] uppercase block">
                FOCUS
              </span>
              <p className="font-mono text-sm text-[#858585]">
                Agent orchestration &bull; RAG &bull; High-throughput Inference
              </p>
            </div>

            {/* Social / Technical Network Links matching frame 38s ELSEWHERE */}
            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#858585] uppercase block">
                ELSEWHERE
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 bg-[#050505] border border-white/10 hover:border-[#F04B36] rounded transition-colors group"
                >
                  <span className="text-[#858585] group-hover:text-[#F5F5F5]">GITHUB</span>
                  <ArrowUpRight size={12} className="text-[#858585] group-hover:text-[#F04B36]" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 bg-[#050505] border border-white/10 hover:border-[#F04B36] rounded transition-colors group"
                >
                  <span className="text-[#858585] group-hover:text-[#F5F5F5]">LINKEDIN</span>
                  <ArrowUpRight size={12} className="text-[#858585] group-hover:text-[#F04B36]" />
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download
                  className="flex items-center justify-between p-2.5 bg-[#050505] border border-white/10 hover:border-[#F04B36] rounded transition-colors group"
                >
                  <span className="text-[#858585] group-hover:text-[#F5F5F5]">RESUME</span>
                  <FileText size={12} className="text-[#858585] group-hover:text-[#F04B36]" />
                </a>

                <div className="flex items-center justify-between p-2.5 bg-[#050505] border border-white/10 rounded">
                  <span className="text-[#F04B36] font-semibold text-[11px] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F04B36] animate-pulse" />
                    ONLINE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Footer Signature matching frame 38s */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#858585]">
          <div className="flex items-center gap-3">
            <span className="text-[#F5F5F5] font-bold">&copy; {new Date().getFullYear()} BHARATH KUNDE.</span>
            <span>All rights reserved.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#858585] hover:text-[#F04B36] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}