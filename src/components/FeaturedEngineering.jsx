import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Lock, Terminal } from 'lucide-react';
import { SELECTED_WORKS } from '../data/portfolioData';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1];

function revealProps(prefersReducedMotion, delay = 0) {
  if (prefersReducedMotion) return {};
  return {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.65, delay, ease: EASE_EDITORIAL },
  };
}

function ActionLink({ href, label, icon: Icon, variant = 'secondary' }) {
  const styles =
    variant === 'primary'
      ? 'px-4 bg-[#F5F5F5] text-[#050505] font-bold hover:bg-[#F04B36] hover:text-white'
      : variant === 'subtle'
        ? 'px-3.5 border border-white/15 bg-white/[0.03] text-[#E0E0E0] hover:text-white hover:border-[#F04B36]/60'
        : 'px-3.5 border border-white/15 text-[#D0D0D0] hover:text-white hover:border-[#F04B36]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/action inline-flex items-center gap-2 py-2.5 rounded-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#F04B36] focus-visible:outline-offset-2 ${styles}`}
    >
      {Icon && <Icon size={13} aria-hidden="true" />}
      <span>{label}</span>
      <ArrowUpRight
        size={13}
        aria-hidden="true"
        className="group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5 motion-reduce:group-hover/action:translate-x-0 motion-reduce:group-hover/action:translate-y-0 transition-transform"
      />
    </a>
  );
}

function ProjectVisual({ project, isWideOrFeatured }) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0A0A0A] border-white/[0.08] ${
        isWideOrFeatured
          ? 'aspect-[16/10] w-full rounded-lg border'
          : 'aspect-[16/10] w-full border-b'
      }`}
    >
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        width={1440}
        height={900}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top brightness-95 group-hover:brightness-105 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 transition-all duration-700 ease-out"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-black/25 pointer-events-none"
        aria-hidden="true"
      />

      {/* Minimal corner project index */}
      <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#050505]/85 backdrop-blur-sm border border-white/10 font-mono text-[10px] tracking-[0.2em] text-[#D0D0D0] uppercase">
        PRJ_{project.id}
      </div>

      {/* Honest status pill */}
      <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#050505]/85 backdrop-blur-sm border border-white/10 font-mono text-[10px] tracking-[0.16em] text-[#F5F5F5] uppercase">
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            project.demo ? 'bg-[#F04B36]' : 'bg-white/60'
          }`}
          aria-hidden="true"
        />
        <span>{project.status}</span>
      </div>
    </div>
  );
}

function ProjectActions({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.07] font-mono text-xs tracking-[0.14em] uppercase">
      {project.demo && (
        <ActionLink
          href={project.demo}
          label="LIVE DEMO"
          icon={ExternalLink}
          variant="primary"
        />
      )}

      {project.exploreUrl && (
        <ActionLink
          href={project.exploreUrl}
          label={project.exploreLabel || 'EXPLORE'}
          variant="subtle"
        />
      )}

      {project.github && (
        <ActionLink
          href={project.github}
          label={project.githubLabel || 'GITHUB'}
          icon={Github}
          variant="secondary"
        />
      )}

      {project.githubSecondary && (
        <ActionLink
          href={project.githubSecondary}
          label={project.githubSecondaryLabel || 'BACKEND REPO'}
          icon={Github}
          variant="secondary"
        />
      )}

      {!project.demo && project.availabilityLabel && (
        <span className="inline-flex items-center gap-1.5 text-[11px] text-[#858585] tracking-[0.14em]">
          <Terminal size={12} className="text-[#F04B36]" aria-hidden="true" />
          <span>{project.availabilityLabel}</span>
        </span>
      )}

      {!project.github && (
        <span className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/10 text-[11px] text-[#858585] rounded-sm">
          <Lock size={12} aria-hidden="true" />
          <span>PRIVATE REPOSITORY</span>
        </span>
      )}
    </div>
  );
}

function ProjectCardContent({ project, isPrimary = false }) {
  return (
    <div className="flex flex-col justify-between h-full space-y-6">
      <div className="space-y-4">
        {/* Top Meta Header */}
        <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-[#F04B36] font-bold shrink-0">{project.id}</span>
            <span className="text-white/20 shrink-0">/</span>
            <span className="text-[#999999] truncate">{project.category}</span>
          </div>
          {isPrimary && (
            <span className="px-2 py-0.5 bg-[#F04B36]/15 border border-[#F04B36]/40 text-[#F04B36] text-[10px] tracking-[0.18em] font-semibold shrink-0">
              FEATURED
            </span>
          )}
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <h3
            className={`font-display font-black uppercase tracking-tight text-[#F5F5F5] leading-[1.02] ${
              isPrimary ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="font-mono text-[11px] text-[#858585] tracking-wider uppercase">
              {project.subtitle}
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-sm sm:text-[15px] text-[#B8B8B8] leading-relaxed font-light">
          {project.description}
        </p>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <ul className="space-y-2 pt-3 border-t border-white/[0.06]">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-mono text-[11px] sm:text-xs text-[#9E9E9E] leading-relaxed"
              >
                <span className="text-[#F04B36] font-bold mt-0.5 shrink-0" aria-hidden="true">
                  &rsaquo;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Stack + Links Footer */}
      <div className="space-y-5 pt-2">
        <div className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 bg-[#111111] border border-white/[0.08] font-mono text-[10px] sm:text-[11px] text-[#B0B0B0] tracking-wider uppercase rounded-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <ProjectActions project={project} />
      </div>
    </div>
  );
}

export default function FeaturedEngineering() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="work" className="relative py-24 sm:py-32 border-b border-white/[0.08] bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        {/* Opening Projects Introduction */}
        <motion.header
          {...revealProps(prefersReducedMotion, 0)}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-12 mb-12 sm:mb-16 border-b border-white/[0.08]"
        >
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#F04B36]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.25em] text-[#858585] uppercase">
                01 / SELECTED WORKS
              </span>
            </div>
            <h2 className="font-display text-4xl xs:text-5xl sm:text-6xl lg:text-[4.25rem] font-black tracking-tight text-[#F5F5F5] uppercase leading-[0.95]">
              SELECTED <span className="text-[#F04B36]">WORKS.</span>
            </h2>
          </div>

          <div className="space-y-2.5 max-w-md lg:text-right">
            <p className="font-mono text-xs sm:text-sm text-[#F04B36] tracking-[0.2em] uppercase font-bold">
              IDEAS ENGINEERED INTO REALITY.
            </p>
            <p className="text-sm sm:text-base text-[#A0A0A0] font-light leading-relaxed">
              Building intelligent systems, practical AI applications and digital products that solve real-world problems.
            </p>
          </div>
        </motion.header>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {SELECTED_WORKS.map((project, index) => {
            const isFeatured = project.layout === 'featured';
            const isWide = project.layout === 'wide';
            const isWideAlt = project.layout === 'wide-alt';

            if (isFeatured || isWide || isWideAlt) {
              return (
                <motion.article
                  key={project.id}
                  {...revealProps(prefersReducedMotion, index * 0.08)}
                  className={`group relative md:col-span-2 lg:col-span-12 bg-[#080808] border rounded-xl p-5 sm:p-7 lg:p-8 transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
                    isFeatured
                      ? 'border-white/[0.14] hover:border-[#F04B36]/50'
                      : 'border-white/[0.1] hover:border-[#F04B36]/45'
                  }`}
                >
                  {/* Editorial hairline highlight on Featured card */}
                  {isFeatured && (
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#F04B36] via-[#F04B36]/40 to-transparent rounded-t-xl"
                      aria-hidden="true"
                    />
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                    <div
                      className={`lg:col-span-7 min-w-0 ${
                        isWide ? 'lg:order-2' : ''
                      }`}
                    >
                      <ProjectVisual project={project} isWideOrFeatured />
                    </div>

                    <div
                      className={`lg:col-span-5 min-w-0 h-full ${
                        isWide ? 'lg:order-1' : ''
                      }`}
                    >
                      <ProjectCardContent project={project} isPrimary={isFeatured} />
                    </div>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                {...revealProps(prefersReducedMotion, index * 0.08)}
                className="group relative md:col-span-1 lg:col-span-6 bg-[#080808] border border-white/[0.1] hover:border-[#F04B36]/45 rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                <ProjectVisual project={project} isWideOrFeatured={false} />
                <div className="p-5 sm:p-6 lg:p-7 flex-1 flex flex-col">
                  <ProjectCardContent project={project} isPrimary={false} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
