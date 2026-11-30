'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, X } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';
import { useExperience } from '@/context/ExperienceContext';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { soundEngine } from '@/lib/audio';

/**
 * Full-screen Unseen-inspired Case Study Overlay (`t_086s` - `t_128s`):
 * - Mixed editorial serif + bold grotesque headline around giant geometric monogram
 * - Project Overview, Capabilities, Tech Stack & Architecture Notes
 * - Interactive live preview canvas
 * - Seamless "Next Project" transition + direct project inquiry trigger
 */
export function ProjectDetailModal() {
  const { activeProject, setActiveProject, requestServiceQuote } = useExperience();

  const currentIdx = activeProject
    ? projects.findIndex((p) => p.id === activeProject.id)
    : -1;
  const nextProject =
    currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.name} Case Study`}
          className="fixed inset-0 z-80 bg-(--bg-primary) text-(--text-primary) overflow-y-auto px-5 sm:px-10 lg:px-16 py-8 sm:py-12"
        >
          {/* Top sticky bar */}
          <div className="max-w-6xl mx-auto flex items-center justify-between mb-10 sm:mb-14">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-(--accent-primary)">
              NO FOUND® // PROJECT ARCHIVE
            </span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveProject(null);
              }}
              aria-label="Close project case study"
              className="w-11 h-11 rounded-full bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Hero Lockup with Giant Monogram Backdrop (inspired by t_086s) */}
            <div className="relative py-10 sm:py-16 flex flex-col items-start">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans-display font-bold text-[15rem] sm:text-[24rem] leading-none text-(--text-primary)/5"
              >
                {activeProject.monogram}
              </div>

              <span className="font-serif-display italic text-2xl sm:text-4xl text-(--accent-primary)">
                PROJECTS /
              </span>
              <h2 className="font-sans-display font-semibold text-[clamp(2.4rem,6.5vw,5.4rem)] leading-[0.95] tracking-[-0.03em] uppercase mt-1">
                {activeProject.name}
              </h2>
              <div className="self-end text-right mt-6 sm:mt-10">
                <div className="font-sans-display font-medium text-2xl sm:text-5xl tracking-tight text-(--text-primary)">
                  {activeProject.primaryCategory}
                </div>
                <div className="font-serif-display italic text-2xl sm:text-5xl text-(--accent-primary)">
                  {activeProject.subtitle}
                </div>
              </div>
            </div>

            {/* Overview & Capabilities Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 border-y border-(--border-subtle)">
              <div className="lg:col-span-6 space-y-3">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-(--accent-primary)">
                  PROJECT OVERVIEW
                </div>
                <p className="text-lg sm:text-2xl text-(--text-primary) leading-snug font-light">
                  {activeProject.overview}
                </p>
              </div>

              <div className="lg:col-span-3 space-y-2">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-(--text-muted)">
                  CAPABILITIES
                </div>
                <ul className="space-y-1.5 text-sm text-(--text-secondary)">
                  {activeProject.capabilities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-(--text-muted)">
                  TECHNOLOGY STACK
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full border border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary)"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Live Product Showcase Stage */}
            <div className="my-12 rounded-3xl overflow-hidden border border-(--border-subtle) aspect-video max-h-135 w-full shadow-(--card-shadow)">
              <ProjectPreviewCanvas mode={activeProject.visualMode} />
            </div>

            {/* Architecture Notes + CTA */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-8 border-b border-(--border-subtle)">
              <div className="md:col-span-8 space-y-2">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-(--accent-primary)">
                  ENGINEERING ARCHITECTURE
                </div>
                <p className="text-sm sm:text-base text-(--text-secondary) leading-relaxed">
                  {activeProject.architectureNotes}
                </p>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <MagneticButton
                  variant="pill"
                  arrow
                  onClick={() => requestServiceQuote(activeProject.primaryCategory)}
                  className="bg-(--pill-bg)! text-(--pill-text)! hover:bg-(--accent-primary)! hover:text-white!"
                >
                  Build Something Similar
                </MagneticButton>
              </div>
            </div>

            {/* Next Project Transition (inspired by t_128s) */}
            {nextProject && (
              <div className="py-14 flex flex-col items-center text-center">
                <span className="font-serif-display italic text-2xl sm:text-3xl text-(--text-muted)">
                  NEXT
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveProject(nextProject);
                  }}
                  className="group mt-2 inline-flex items-center gap-3 font-sans-display font-semibold text-3xl sm:text-6xl tracking-tight text-(--text-primary) hover:text-(--accent-primary) transition-colors cursor-pointer"
                >
                  <span>{nextProject.name}</span>
                  <ArrowDownRight className="w-8 h-8 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
