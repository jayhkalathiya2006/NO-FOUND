'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useExperience } from '@/context/ExperienceContext';

/**
 * Editorial studio hero section inspired by Unseen Studio:
 * - Headline: "WE BUILD WHAT DOESN'T EXIST YET."
 * - Description: "We combine artificial intelligence, engineering and creative technology to build extraordinary digital experiences."
 * - Pure typographic hierarchy, authentic agency metadata, intentional whitespace
 */
export function HeroSection() {
  const { scrollToSection } = useExperience();

  return (
    <section
      id="hero"
      className="relative min-h-svh w-full flex flex-col items-center justify-center overflow-hidden px-5 sm:px-10 pt-28 pb-24 select-none"
    >
      {/* Clean, static, architectural ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-(--bg-primary) bg-[radial-gradient(circle_at_50%_52%,rgba(124,58,237,0.08),transparent_70%)]"
      />

      {/* Subtle Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_48%,var(--bg-primary)_0%,transparent_62%,var(--bg-primary)_115%)] opacity-40"
      />

      {/* Center Editorial Composition */}
      <div className="relative z-20 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Brand Eyebrow Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-(--border-subtle) bg-(--bg-glass) backdrop-blur-md mb-8 shadow-xs"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#860107]" />
          <span className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.24em] text-(--text-secondary)">
            NO FOUND® · CREATIVE ENGINEERING &amp; APPLIED AI
          </span>
        </motion.div>

        {/* Master Headline: WE BUILD WHAT DOESN'T EXIST YET. */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="tracking-tight"
        >
          <span className="block font-sans-display font-medium text-[clamp(2.65rem,7vw,6rem)] leading-[0.94] tracking-[-0.038em] text-(--text-primary)">
            WE BUILD WHAT
          </span>
          <span
            className="block font-serif-display italic font-light text-[clamp(2.85rem,7.6vw,6.6rem)] leading-[0.93] tracking-[-0.02em] mt-1 bg-clip-text text-transparent"
            style={{
              backgroundImage:
                'linear-gradient(90deg, var(--hero-grad-from) 0%, var(--hero-grad-via) 45%, var(--hero-grad-to) 100%)',
            }}
          >
            DOESN&apos;T EXIST YET.
          </span>
        </motion.h1>

        {/* Master Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mt-7 max-w-2xl text-base sm:text-lg text-(--text-secondary) leading-relaxed font-normal px-2"
        >
          We combine artificial intelligence, systems engineering and creative technology to build extraordinary digital experiences.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            variant="pill"
            arrow
            onClick={() => scrollToSection('projects')}
          >
            View our work
          </MagneticButton>
          <MagneticButton
            variant="outline"
            onClick={() => scrollToSection('contact')}
          >
            Initiate Project
          </MagneticButton>
        </motion.div>

        {/* Studio Status & Architecture Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-6 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-(--text-muted)"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>STUDIO CAPACITY // 2026 ACTIVE</span>
          </span>
          <span className="hidden sm:inline text-(--text-muted)/30">/</span>
          <span>LONDON &amp; GLOBAL</span>
          <span className="hidden sm:inline text-(--text-muted)/30">/</span>
          <span>AUTONOMOUS AGENTS · PLATFORMS · SPATIAL</span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About NO FOUND"
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-(--text-muted) hover:text-(--accent-soft) transition-colors cursor-pointer"
      >
        <span className="font-mono-tech text-[9px] tracking-[0.26em] uppercase">Scroll</span>
        <span className="w-px h-7 bg-linear-to-b from-(--accent-primary) to-transparent" />
      </button>
    </section>
  );
}
