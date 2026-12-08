'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Workflow,
  ArrowUpRight,
} from 'lucide-react';
import { serviceCategories, type ServiceCategory, type ServiceItem } from '@/data/services';
import GlassFolder, { type ArtPreset, type ArtRecipe, type FolderFile } from '@/components/ui/GlassFolder';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';
import {
  consumeReturnState,
  restoreScrollPosition,
  saveReturnState,
} from '@/lib/returnState';

const SERVICE_VIOLET_MARBLE: ArtRecipe = {
  style: 'marble',
  colors: ['#100820', '#2e1065', '#6d28d9', '#a78bfa', '#ede9fe', '#ffffff'],
  scale: 0.7,
  warp: 3.1,
  angle: 0.5,
  gloss: 0.45,
  veins: 0.35,
};

function getServiceFolderArt(hue: ServiceItem['accentHue'], idx: number): ArtPreset | ArtRecipe {
  if (hue === 'purple') return SERVICE_VIOLET_MARBLE;
  if (hue === 'crimson') return 'ember';
  if (hue === 'lavender') return 'glacier';
  if (idx % 2 === 0) return 'aurora';
  return 'dusk';
}

const SHORT_FOLDER_LABELS: Record<string, string> = {
  'AI-Powered Image Processing': 'AI Image Studio',
  'Intelligent Workflow Solutions': 'Workflow Systems',
  'Mobile App Development': 'Mobile Apps',
  'Frontend Engineering': 'Frontend Craft',
  'Interactive 3D Websites': 'Interactive 3D',
  '3D & WebGL Experiences': 'WebGL & Shaders',
  'Immersive Digital Experiences': 'Immersive Digital',
  'Digital Transformation': 'Digital Systems',
};

function getFolderLabel(title: string): string {
  return SHORT_FOLDER_LABELS[title] ?? title;
}

function CategoryVisualBadge({ style }: { style: ServiceCategory['visualStyle'] }) {
  if (style === 'neural') {
    return (
      <div className="w-12 h-12 rounded-xl border border-border bg-muted flex items-center justify-center">
        <BrainCircuit className="w-5 h-5 text-ring" />
      </div>
    );
  }
  if (style === 'engineering') {
    return (
      <div className="w-12 h-12 rounded-xl border border-border bg-muted flex items-center justify-center">
        <Code2 className="w-5 h-5 text-ring" />
      </div>
    );
  }
  if (style === 'webgl') {
    return (
      <div className="w-12 h-12 rounded-xl border border-border bg-muted flex items-center justify-center">
        <Sparkles className="w-5 h-5 text-ring" />
      </div>
    );
  }
  return (
    <div className="w-12 h-12 rounded-xl border border-border bg-muted flex items-center justify-center">
      <Workflow className="w-5 h-5 text-ring" />
    </div>
  );
}


export function ServicesSection() {
  const router = useRouter();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(serviceCategories[0].id);
  const [selectedService, setSelectedService] = useState<ServiceItem>(
    serviceCategories[0].services[0]
  );
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const { requestServiceQuote, theme, setCursorMode } = useExperience();

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const saved = consumeReturnState('services');
      if (!saved) return;
      if (saved.category) {
        const cat = serviceCategories.find((c) => c.id === saved.category);
        if (cat) {
          setActiveCategoryId(cat.id);
          const srv = cat.services.find((s) => s.id === saved.folderId);
          if (srv) setSelectedService(srv);
        }
      }
      setOpenFolderId(saved.folderId);
      restoreScrollPosition(saved.scrollY);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const activeCategory =
    serviceCategories.find((c) => c.id === activeCategoryId) ?? serviceCategories[0];

  const handleSelectCategory = (cat: ServiceCategory) => {
    setActiveCategoryId(cat.id);
    setSelectedService(cat.services[0]);
    soundEngine.playClick();
  };

  return (
    <section
      id="services"
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-border bg-card overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-ring">
                [ 02 / CAPABILITIES &amp; SERVICES ]
              </span>
              <span className="h-px w-12 bg-(--border-strong)" />
            </div>
            <h2 className="leading-[0.95] tracking-[-0.03em]">
              <span className="font-sans-display font-medium text-[clamp(2.25rem,5.2vw,4.5rem)] text-(--text-primary)">
                Intelligent{' '}
              </span>
              <span className="font-serif-display italic font-light text-[clamp(2.4rem,5.6vw,4.85rem)] text-ring">
                Engineering
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
            Four interconnected disciplines across 24 specialized capabilities—built
            to take ambitious digital products from experiment to production scale.
          </p>
        </div>

        {/* Interactive Category Switcher */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10"
        >
          {serviceCategories.map((cat) => {
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(cat)}
                onMouseEnter={() => soundEngine.playHover()}
                className={`group text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${isSelected
                  ? 'border-ring bg-muted shadow-(--card-shadow)'
                  : 'border-border bg-(--bg-primary)/55 hover:border-(--border-strong)'
                  }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[11px] tracking-[0.18em] text-ring">
                    {cat.number}
                  </span>
                  <span className="font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full border border-border text-(--text-muted)">
                    {cat.services.length} services
                  </span>
                </div>
                <div className="font-sans-display font-semibold text-base sm:text-lg text-(--text-primary) group-hover:text-ring transition-colors">
                  {cat.name}
                </div>
                <div className="text-xs text-(--text-muted) mt-1 line-clamp-1">
                  {cat.tagline}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Stage + Interactive Service Cards + Detail Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Service Cards Grid for Active Category */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-muted p-5">
              <CategoryVisualBadge style={activeCategory.visualStyle} />
              <div>
                <h3 className="font-sans-display font-semibold text-lg text-(--text-primary)">
                  {activeCategory.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {activeCategory.description}
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.16 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 pt-6"
              >
                {activeCategory.services.map((srv, idx) => {
                  const isFocused = selectedService.id === srv.id;
                  const folderArt = getServiceFolderArt(srv.accentHue, idx);
                  const folderFiles: FolderFile[] = [
                    { name: 'Architecture', meta: srv.title, art: folderArt },
                    ...srv.deliverables.map((del, dIdx) => ({
                      name: del,
                      meta: `Spec 0${dIdx + 1}`,
                    })),
                  ];

                  return (
                    <article
                      key={srv.id}
                      onClick={() => {
                        setSelectedService(srv);
                        soundEngine.playClick();
                      }}
                      onMouseEnter={() => {
                        setSelectedService(srv);
                        soundEngine.playHover();
                      }}
                      className="group relative flex flex-col cursor-pointer"
                    >
                      <div
                        onMouseEnter={() => setCursorMode('hide')}
                        onMouseLeave={() => setCursorMode('default')}
                        className="w-full flex justify-center pt-3 pb-2"
                      >
                        <GlassFolder
                          label={getFolderLabel(srv.title)}
                          meta={`${activeCategory.number}.${String(idx + 1).padStart(2, '0')} · ${srv.deliverables.length} specs`}
                          tone={theme === 'dark' ? 'dark' : 'light'}
                          art={folderArt}
                          seed={idx + 21}
                          files={folderFiles}
                          action="more"
                          width={310}
                          open={openFolderId === srv.id}
                          appear={true}
                          appearDelay={idx * 60}
                          onOpenChange={(next) => {
                            setOpenFolderId(next ? srv.id : null);
                            if (next) setSelectedService(srv);
                          }}
                          onFileSelect={(_file, fileIdx) => {
                            saveReturnState({
                              section: 'services',
                              category: activeCategoryId,
                              folderId: srv.id,
                              scrollY: window.scrollY,
                            });
                            const fileKey = fileIdx === 0 ? 'architecture' : `spec-${fileIdx}`;
                            router.push(`/services/${srv.id}?file=${fileKey}`);
                          }}
                          onInteractSound={(kind) =>
                            kind === 'hover' ? soundEngine.playHover() : soundEngine.playClick()
                          }
                          menu={[
                            {
                              label: 'Open Full Details ↘',
                              onSelect: () => router.push(`/services/${srv.id}`),
                            },
                            {
                              label: 'Inspect Blueprint',
                              onSelect: () => setSelectedService(srv),
                            },
                            {
                              label: 'Inquire ↘',
                              onSelect: () => requestServiceQuote(srv.title),
                            },
                          ]}
                        />
                      </div>

                      <div
                        className={`mt-3 pt-3 border-t transition-colors duration-300 ${isFocused
                          ? 'border-ring'
                          : 'border-border group-hover:border-(--border-strong)'
                          }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-sans-display font-medium text-base text-(--text-primary) group-hover:text-ring transition-colors">
                            {srv.title}
                          </h4>
                          <ArrowUpRight
                            className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isFocused
                              ? 'text-ring translate-x-0.5 -translate-y-0.5'
                              : 'text-(--text-muted) group-hover:text-(--text-primary)'
                              }`}
                          />
                        </div>

                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                          {srv.summary}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-ring">
                            {isFocused ? '● Blueprint Active' : 'Inspect Blueprint'}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              requestServiceQuote(srv.title);
                            }}
                            className="font-mono-tech text-[10px] uppercase tracking-wider text-(--text-primary) hover:text-ring underline underline-offset-4 cursor-pointer"
                          >
                            Inquire ↘
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Live Service Blueprint Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-border bg-card p-7 sm:p-9 shadow-(--card-shadow) relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-between mb-6">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--accent-soft)">
                <Cpu className="w-3.5 h-3.5" />
                SERVICE BLUEPRINT
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-chart-3/20 border border-chart-3/45 text-(--text-primary)">
                <span className="w-1.5 h-1.5 rounded-full bg-chart-3" />
                {activeCategory.name}
              </span>
            </div>

            <motion.div
              key={selectedService.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="relative z-10"
            >
              <h3 className="font-serif-display italic font-light text-3xl sm:text-4xl text-(--text-primary) leading-tight mb-4">
                {selectedService.title}
              </h3>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-7">
                {selectedService.summary}
              </p>

              <div className="space-y-5 mb-8">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-(--text-muted) mb-2.5 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-ring" />
                    Core Deliverables
                  </div>
                  <ul className="space-y-2">
                    {selectedService.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2.5 text-sm text-(--text-primary)"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-(--accent-neon)" />
                        {del}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-(--bg-primary)/70 p-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-(--text-muted) mb-1">
                    Architecture Stack
                  </div>
                  <div className="font-mono-tech text-xs text-ring leading-relaxed">
                    {selectedService.architecture}
                  </div>
                </div>
              </div>

              <MagneticButton
                variant="pill"
                arrow
                onClick={() => requestServiceQuote(selectedService.title)}
                className="w-full justify-center"
              >
                Build with {selectedService.title}
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Crawlable Directory of All 24 Service Pages */}
        <nav
          aria-label="All service capabilities"
          className="mt-14 pt-10 border-t border-border"
        >
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--text-muted) mb-4">
            Complete Capabilities Index (24)
          </div>
          <div className="flex flex-wrap gap-2">
            {serviceCategories.flatMap((cat) =>
              cat.services.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/services/${srv.id}`}
                  className="px-3 py-1.5 rounded-full border border-border bg-background/60 text-xs text-muted-foreground hover:border-ring hover:text-ring transition-colors"
                >
                  {srv.title}
                </Link>
              ))
            )}
          </div>
        </nav>
      </div>
    </section>
  );
}
