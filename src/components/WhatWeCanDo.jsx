import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

export default function WhatWeCanDo() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="services" className="relative py-32 border-b border-white/[0.08] select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-16">
          <span className="w-2 h-2 rounded-full bg-[#F04B36]" />
          <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
            02 // SERVICES &amp; CAPABILITIES
          </span>
        </div>

        {/* Layout matching frames 00:18-00:20: List on Left, Giant 'WHAT WE CAN DO' on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Services List on Left (7 columns) */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08]">
            {CAPABILITIES.map((cap) => {
              const isHovered = hoveredId === cap.id;

              return (
                <div
                  key={cap.id}
                  onMouseEnter={() => setHoveredId(cap.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative py-7 px-4 transition-all duration-300 hover:bg-[#0c0c0c] rounded-xl cursor-default"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className={`font-bold transition-colors ${isHovered ? 'text-[#F04B36]' : 'text-[#858585]'}`}>
                          0{cap.id} //
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#F5F5F5] group-hover:text-[#F04B36] transition-colors">
                          {cap.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#858585] pl-10 font-light leading-relaxed">
                        {cap.description}
                      </p>
                    </div>

                    <div className="pt-1">
                      <ArrowUpRight
                        size={16}
                        className={`transition-all duration-300 ${
                          isHovered ? 'text-[#F04B36] translate-x-0.5 -translate-y-0.5' : 'text-[#858585]/40'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Giant 'WHAT WE CAN DO' on Right (5 columns) */}
          <div className="lg:col-span-5 lg:sticky lg:top-36 space-y-4">
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl font-black tracking-[-0.03em] text-[#F5F5F5] uppercase leading-[0.85]">
              WHAT WE<br />
              <span className="text-[#F04B36]">CAN DO</span>
            </h2>
            <div className="h-[2px] w-20 bg-[#F04B36] my-6" />
            <p className="font-mono text-xs text-[#858585] tracking-widest uppercase leading-relaxed max-w-sm">
              ENGINEERING ADAPTIVE AUTONOMOUS WORKFLOWS &bull; MULTI-API LLM PLATFORMS &bull; HIGH-THROUGHPUT FULL-STACK ARCHITECTURES
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
