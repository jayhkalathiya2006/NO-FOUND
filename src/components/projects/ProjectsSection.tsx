'use client';

import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/projects';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';
import { siteConfig } from '@/lib/config';

/**
 * Unseen-inspired Selected Projects Showcase:
 * - Centered heading + pill filter bar with superscript counts
 * - Spacious 2-column visual cards with subtle 3D scroll/hover perspective tilt
 * - Dynamic category filtering with layout choreography
 * - Mid/bottom partner CTA pill
 */
export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const { setActiveProject, setCursorMode, scrollToSection } = useExperience();
  const gridRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      All: projects.length,
      AI: 0,
      Branding: 0,
      Digital: 0,
      Applications: 0,
      Experiments: 0,
    };
    projects.forEach((p) => {
      p.categories.forEach((cat) => {
        map[cat] = (map[cat] ?? 0) + 1;
      });
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const handleOpenProject = (project: ProjectItem) => {
    soundEngine.playClick();
    setActiveProject(project);
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-primary) overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Unseen-Style Section Heading + Filter Bar */}
        <div className="text-center flex flex-col items-center mb-14 sm:mb-20">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-primary) mb-4">
            [ 03 / SELECTED PORTFOLIO ]
          </span>
          <h2 className="font-sans-display font-medium tracking-[-0.03em] text-[clamp(2.5rem,5.8vw,4.75rem)] leading-none text-(--text-primary) mb-7">
            Selected{' '}
            <span className="font-serif-display italic font-light text-(--accent-primary)">
              Projects
            </span>
          </h2>

          {/* Pill Category Filter Container */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full p-1.5 border border-(--border-subtle) bg-(--bg-surface)/90 backdrop-blur-md shadow-sm"
          >
            {projectCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat);
                    soundEngine.playClick();
                  }}
                  onMouseEnter={() => {
                    setCursorMode('hide');
                    soundEngine.playHover();
                  }}
                  onMouseLeave={() => setCursorMode('default')}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer flex items-start gap-1 ${
                    active
                      ? 'bg-(--pill-bg) text-(--pill-text) shadow-md'
                      : 'text-(--text-secondary) hover:text-(--text-primary)'
                  }`}
                >
                  <span>{cat}</span>
                  <sup className="font-mono-tech text-[9px] opacity-65 top-0">
                    {counts[cat]}
                  </sup>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Spacious Portfolio Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            ref={gridRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-16"
          >
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => {
                  setCursorMode('view');
                  soundEngine.playHover();
                }}
                onMouseLeave={() => setCursorMode('default')}
                onClick={() => handleOpenProject(project)}
                className="group cursor-pointer flex flex-col"
              >
                {/* Cover Visual Container with Unseen-inspired 3D curve & hover lift */}
                <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden border border-(--border-subtle) group-hover:border-(--accent-neon) shadow-(--card-shadow) transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:transform-[perspective(1100px)_rotateX(1.5deg)_scale(1.01)]">
                  <ProjectPreviewCanvas mode={project.visualMode} />

                  {/* Hover Glass Overlay Badge */}
                  <div className="pointer-events-none absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-(--pill-bg)/90 border border-(--accent-neon)/50 text-(--pill-text) font-mono-tech text-[10px] tracking-[0.16em] uppercase backdrop-blur-md shadow-md">
                      View Project ↘
                    </span>
                  </div>
                </div>

                {/* Card Metadata & Bottom Divider Rule (Unseen style) */}
                <div className="mt-4 pb-4 border-b border-(--border-subtle) group-hover:border-(--accent-primary) transition-colors duration-300">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-sans-display font-medium text-xl sm:text-2xl text-(--text-primary) group-hover:text-(--accent-primary) transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-(--text-muted) mt-0.5">
                        {project.primaryCategory} · {project.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenProject(project);
                      }}
                      aria-label={`View ${project.name} details`}
                      className="mt-1 p-1.5 rounded-full text-(--text-primary) group-hover:text-(--accent-neon) transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 cursor-pointer"
                    >
                      <ArrowDownRight className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-(--text-secondary) leading-relaxed mt-3 line-clamp-2">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Chips */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full border border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary)"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Floating Unseen-Style Inquiry Bridge Pill */}
        <div className="mt-16 sm:mt-24 flex flex-col items-center text-center gap-3">
          <p className="text-xs sm:text-sm text-(--text-secondary)">
            Looking for an AI &amp; engineering partner for your next build?
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              scrollToSection('contact');
            }}
            onMouseEnter={() => {
              setCursorMode('hide');
              soundEngine.playHover();
            }}
            onMouseLeave={() => setCursorMode('default')}
            className="inline-flex items-center gap-2.5 rounded-full px-6 py-3 bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white text-sm font-medium shadow-[0_12px_36px_rgba(139,92,246,0.25)] transition-all duration-300 cursor-pointer"
          >
            <span>{siteConfig.projectsEmail}</span>
            <span aria-hidden="true">↘</span>
          </button>
        </div>
      </div>
    </section>
  );
}
