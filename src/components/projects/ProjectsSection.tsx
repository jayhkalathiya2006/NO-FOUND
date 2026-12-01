'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/projects';
import GlassFolder, {
  type ArtRecipe,
  type FolderArt,
  type FolderFile,
} from '@/components/ui/GlassFolder';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';
import { siteConfig } from '@/lib/config';
import {
  consumeReturnState,
  restoreScrollPosition,
  saveReturnState,
} from '@/lib/returnState';

const NOFOUND_VIOLET_STREAK: ArtRecipe = {
  style: 'streak',
  colors: ['#f8f7fc', '#ddd6fe', '#7c3aed', '#3b1d7a', '#120921'],
  scale: 0.72,
  warp: 1.5,
  angle: 0.42,
  gloss: 0.25,
  veins: 0,
};

const STUDIO_CRIMSON_MARBLE: ArtRecipe = {
  style: 'marble',
  colors: ['#0e0818', '#2e1065', '#6d28d9', '#860107', '#dc2626', '#fde8e8'],
  scale: 0.68,
  warp: 3.3,
  angle: -0.45,
  gloss: 0.55,
  veins: 0.5,
};

function getProjectFolderConfig(project: ProjectItem): {
  art: FolderArt;
  files: FolderFile[];
} {
  switch (project.id) {
    case 'buildercrm':
      return {
        art: 'glacier',
        files: [
          { name: 'Pipeline Workspace', meta: project.techStack[0], art: 'aurora' },
          { name: project.capabilities[0], meta: 'System Core' },
          { name: project.capabilities[1], meta: 'Operations' },
          { name: 'Case Study.pdf', meta: `${project.capabilities.length} modules` },
        ],
      };
    case 'studio-pic':
      return {
        art: STUDIO_CRIMSON_MARBLE,
        files: [
          { name: 'Diffusion Canvas', meta: 'PyTorch · WebGL', art: 'ember' },
          { name: project.capabilities[0], meta: 'Inference' },
          { name: project.capabilities[1], meta: 'Art Direction' },
          { name: 'Case Study.pdf', meta: `${project.capabilities.length} modules` },
        ],
      };
    case 'umbrella':
      return {
        art: 'dusk',
        files: [
          { name: 'Social Stream UI', meta: 'Flutter · Dart', art: 'dusk' },
          { name: project.capabilities[0], meta: 'Mobile UX' },
          { name: project.capabilities[1], meta: '60fps Sync' },
          { name: 'Case Study.pdf', meta: `${project.capabilities.length} modules` },
        ],
      };
    case 'sudoku-master':
      return {
        art: NOFOUND_VIOLET_STREAK,
        files: [
          { name: 'Logic Solver Core', meta: 'Constraint Engine', art: 'glacier' },
          { name: project.capabilities[0], meta: 'Algorithm' },
          { name: project.capabilities[2], meta: 'Ergonomics' },
          { name: 'Case Study.pdf', meta: `${project.capabilities.length} modules` },
        ],
      };
    case 'ai-fashion-studio':
      return {
        art: 'aurora',
        files: [
          { name: 'Neural Garment Drape', meta: 'Vision · GPU', art: 'aurora' },
          { name: project.capabilities[0], meta: 'Segmentation' },
          { name: project.capabilities[2], meta: 'Lookbook' },
          { name: 'Case Study.pdf', meta: `${project.capabilities.length} modules` },
        ],
      };
    case 'food-delivery-platform':
    default:
      return {
        art: 'verdant',
        files: [
          { name: 'Craving Discovery AI', meta: 'Semantic UI', art: 'verdant' },
          { name: project.capabilities[0], meta: 'Recommendations' },
          { name: project.capabilities[2], meta: 'Live Dispatch' },
          { name: 'Case Study.pdf', meta: `${project.capabilities.length} modules` },
        ],
      };
  }
}

/**
 * Selected Projects Showcase featuring interactive GlassFolder Cards:
 * - Centered heading + pill filter bar with superscript counts
 * - Interactive 3-layer frosted glass folders holding each project's real deliverables
 * - Hover lean + click-to-fan sheets + keyboard-accessible frosted menu
 * - Clicking any file inside a folder or card metadata opens the full Case Study Modal
 */
export function ProjectsSection() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const { setActiveProject, setCursorMode, scrollToSection, requestServiceQuote, theme } =
    useExperience();
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const saved = consumeReturnState('projects');
      if (!saved) return;
      if (saved.category && projectCategories.includes(saved.category as ProjectCategory)) {
        setActiveCategory(saved.category as ProjectCategory);
      }
      setOpenFolderId(saved.folderId);
      restoreScrollPosition(saved.scrollY);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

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
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-primary) overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Section Heading + Filter Bar */}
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

        {/* 3-Column Interactive GlassFolder Portfolio Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            ref={gridRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 sm:gap-y-16"
          >
            {filtered.map((project, idx) => {
              const folderConfig = getProjectFolderConfig(project);
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => handleOpenProject(project)}
                  className="group cursor-pointer flex flex-col"
                >
                  {/* Tactile 3-Layer Glass Folder Stage */}
                  <div
                    onMouseEnter={() => setCursorMode('hide')}
                    onMouseLeave={() => setCursorMode('default')}
                    className="w-full flex justify-center pt-4 pb-2"
                  >
                    <GlassFolder
                      label={project.name}
                      meta={`${project.primaryCategory} · ${project.capabilities.length} files`}
                      tone={theme === 'dark' ? 'dark' : 'light'}
                      art={folderConfig.art}
                      seed={idx + 3}
                      files={folderConfig.files}
                      action="more"
                      width={340}
                      open={openFolderId === project.id}
                      onOpenChange={(next) => setOpenFolderId(next ? project.id : null)}
                      appear={true}
                      appearDelay={idx * 75}
                      onInteractSound={(kind) =>
                        kind === 'hover' ? soundEngine.playHover() : soundEngine.playClick()
                      }
                      onFileSelect={(_file, fileIdx) => {
                        saveReturnState({
                          section: 'projects',
                          category: activeCategory,
                          folderId: project.id,
                          scrollY: window.scrollY,
                        });
                        const fileKeys = ['overview', 'cap-1', 'cap-2', 'case-study'];
                        const key = fileKeys[fileIdx] ?? 'overview';
                        router.push(`/projects/${project.slug}?file=${key}`);
                      }}
                      menu={[
                        {
                          label: 'Open Full Dossier ↘',
                          onSelect: () => router.push(`/projects/${project.slug}`),
                        },
                        {
                          label: 'Quick Case Study',
                          onSelect: () => handleOpenProject(project),
                        },
                        {
                          label: 'Request Similar Build',
                          onSelect: () => requestServiceQuote(project.name),
                        },
                      ]}
                    />
                  </div>

                  {/* Card Metadata & Bottom Divider Rule */}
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
                        onMouseEnter={() => {
                          setCursorMode('hide');
                          soundEngine.playHover();
                        }}
                        onMouseLeave={() => setCursorMode('default')}
                        aria-label={`View ${project.name} details`}
                        className="mt-1 p-1.5 rounded-full text-(--text-primary) group-hover:text-(--accent-primary) transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 cursor-pointer"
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
              );
            })}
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
