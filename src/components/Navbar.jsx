import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('HOME');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation tabs: HOME, ABOUT, SKILLS, PROJECTS, CONTACT
  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#intro' },
    { label: 'SKILLS', href: '#about' },
    { label: 'PROJECTS', href: '#work' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/[0.08] py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Left */}
          <a
            href="#home"
            className="flex items-center gap-2 font-mono text-sm tracking-[0.2em] font-bold text-[#F5F5F5] hover:text-[#F04B36] transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#F04B36]" />
            <span>{PERSONAL_INFO.name}</span>
          </a>

          {/* Desktop Nav Center/Right */}
          <nav className="hidden md:flex items-center gap-7">
            <div className="flex items-center gap-6 font-mono text-xs tracking-[0.2em] text-[#858585]">
              {navLinks.map((link) => {
                const isActive = activeTab === link.label;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setActiveTab(link.label)}
                    className={`transition-colors relative py-1 hover:text-[#F5F5F5] ${
                      isActive ? 'text-[#F5F5F5]' : 'text-[#858585]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#F04B36]"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Resume Direct Link */}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-white/10 font-mono text-xs text-[#A0A0A0] hover:text-white hover:border-[#F04B36]/60 transition-colors bg-white/5"
            >
              <span>RESUME</span>
              <FileText size={12} className="text-[#F04B36]" />
            </a>

            {/* Availability Indicator */}
            <div className="h-4 w-[1px] bg-white/10" />
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#858585] border border-white/10 px-3 py-1.5 rounded-full bg-black/40">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F04B36] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F04B36]"></span>
              </span>
              <span className="text-[#F5F5F5] text-[10px] uppercase font-medium">AVAILABLE</span>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded border border-white/10 font-mono text-[11px] text-[#F5F5F5] bg-black/40"
            >
              CV
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#F5F5F5] hover:text-[#F04B36] p-1.5 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[65px] bg-[#050505] z-40 p-8 flex flex-col justify-between border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col gap-6 pt-6">
              {navLinks.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5] hover:text-[#F04B36] transition-colors flex items-center justify-between border-b border-white/[0.06] pb-4"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#858585]">0{idx + 1}</span>
                </a>
              ))}
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-2xl font-bold tracking-tight text-[#F04B36] hover:text-white transition-colors flex items-center justify-between border-b border-white/[0.06] pb-4"
              >
                <span>DOWNLOAD RESUME (PDF)</span>
                <FileText size={18} />
              </a>
            </div>

            <div className="border-t border-white/10 pt-6 font-mono text-xs text-[#858585] space-y-2">
              <div className="flex items-center gap-2 text-[#F04B36]">
                <span className="w-2 h-2 rounded-full bg-[#F04B36] inline-block" />
                <span>{PERSONAL_INFO.availability}</span>
              </div>
              <p className="text-[11px] text-[#858585]">{PERSONAL_INFO.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
