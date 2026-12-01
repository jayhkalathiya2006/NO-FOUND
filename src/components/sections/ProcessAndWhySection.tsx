'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { differentiators, processSteps } from '@/data/lab';
import GlassFolder, { type ArtPreset, type ArtRecipe } from '@/components/ui/GlassFolder';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';
import {
  consumeReturnState,
  restoreScrollPosition,
  saveReturnState,
} from '@/lib/returnState';

const whyFolderArts: (ArtPreset | ArtRecipe)[] = [
  {
    style: 'marble',
    colors: ['#0c0618', '#2e1065', '#6d28d9', '#a855f7', '#e9d5ff', '#f8f7fc'],
    scale: 0.7,
    warp: 3.2,
    angle: 0.6,
    gloss: 0.48,
    veins: 0.4,
  },
  'glacier',
  'aurora',
  'dusk',
  'verdant',
  'ember',
];

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ProcessAndWhySection() {
  const router = useRouter();
  const { reducedMotion, theme, setCursorMode } = useExperience();
  const processContainerRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const saved = consumeReturnState('why-us');
      if (!saved) return;
      setOpenFolderId(saved.folderId);
      restoreScrollPosition(saved.scrollY);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (reducedMotion || !processContainerRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: processContainerRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.6,
            },
          }
        );
      }

      const items = gsap.utils.toArray<HTMLElement>('.nf-process-row');
      items.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, processContainerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      {/* 11. OUR PROCESS — Scroll-connected storytelling */}
      <section
        id="process"
        ref={processContainerRef}
        className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-primary) overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-primary) block mb-4">
                [ 05 / METHODOLOGY ]
              </span>
              <h2 className="leading-[0.95] tracking-[-0.03em]">
                <span className="font-sans-display font-medium text-[clamp(2.25rem,5vw,4.25rem)] text-(--text-primary)">
                  From Spark to{' '}
                </span>
                <span className="font-serif-display italic font-light text-[clamp(2.4rem,5.4vw,4.6rem)] text-(--accent-primary)">
                  Evolution
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-(--text-secondary)">
              Six connected disciplines uniting architectural strategy, creative
              craft, and continuous engineering refinement.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-12">
            {/* Background static spine */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-0.5 bg-(--border-subtle)"
            />
            {/* GSAP scroll-scrubbed purple->crimson progress spine */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              style={{ transformOrigin: 'top' }}
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-0.5 bg-linear-to-b from-[#C4B5FD] via-[#8B5CF6] to-[#860107]"
            />

            <div className="space-y-5 sm:space-y-6">
              {processSteps.map((item, index) => {
                const isActive = activeStep === index;
                return (
                  <div
                    key={item.step}
                    onMouseEnter={() => {
                      setActiveStep(index);
                      soundEngine.playHover();
                    }}
                    className={`nf-process-row group relative rounded-2xl border p-6 sm:p-8 transition-all duration-400 ${
                      isActive
                        ? 'border-(--accent-primary) bg-(--bg-surface) shadow-(--card-shadow)'
                        : 'border-(--border-subtle) bg-(--bg-surface)/40 hover:border-(--border-strong)'
                    }`}
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-5.5 sm:-left-9.75 top-8 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-white border-(--accent-primary) scale-110 shadow-sm'
                          : 'bg-(--bg-surface) border-(--border-strong)'
                      }`}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
                      <div className="md:col-span-5 flex items-baseline gap-4">
                        <span className="font-mono-tech text-xs sm:text-sm text-(--accent-primary)">
                          {item.step} —
                        </span>
                        <h3 className="font-sans-display font-semibold text-2xl sm:text-3xl tracking-tight text-(--text-primary)">
                          {item.title}
                        </h3>
                      </div>

                      <div className="md:col-span-7 space-y-1.5">
                        <p className="font-serif-display italic text-xl sm:text-2xl text-(--text-primary)">
                          {item.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-(--text-secondary) leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. WHY NO FOUND — Interactive Glass Folder Architecture */}
      <section
        id="why-us"
        className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-surface) overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-primary) block mb-4">
                [ 06 / WHY NO FOUND ]
              </span>
              <h2 className="leading-[0.95] tracking-[-0.03em]">
                <span className="font-sans-display font-medium text-[clamp(2.2rem,5vw,4.25rem)] text-(--text-primary)">
                  Engineered for{' '}
                </span>
                <span className="font-serif-display italic font-light text-[clamp(2.4rem,5.4vw,4.6rem)] text-(--accent-primary)">
                  Category Leaders
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm text-(--text-secondary) leading-relaxed">
                Why ambitious founders and teams choose NO FOUND when generic software
                templates and surface-level AI integrations fall short.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 sm:gap-y-16">
            {differentiators.map((diff, idx) => {
              const folderArt = whyFolderArts[idx % whyFolderArts.length];
              const folderLabel =
                diff.title === 'Creative Problem-Solving'
                  ? 'Creative Systems'
                  : diff.title === 'User-Focused Experiences'
                  ? 'Human-First UX'
                  : diff.title;
              return (
                <div
                  key={diff.index}
                  className="group flex flex-col"
                >
                  <div
                    onMouseEnter={() => setCursorMode('hide')}
                    onMouseLeave={() => setCursorMode('default')}
                    className="w-full flex justify-center pt-4 pb-2"
                  >
                    <GlassFolder
                      label={folderLabel}
                      tone={theme === 'dark' ? 'dark' : 'light'}
                      art={folderArt}
                      seed={idx + 11}
                      action="add"
                      width={330}
                      open={openFolderId === diff.index}
                      onOpenChange={(next) => setOpenFolderId(next ? diff.index : null)}
                      appear={true}
                      appearDelay={idx * 80}
                      onInteractSound={(kind) =>
                        kind === 'hover' ? soundEngine.playHover() : soundEngine.playClick()
                      }
                      onAdd={(currentFiles) => ({
                        name: `Spec Note #${currentFiles.length + 1}`,
                        meta: diff.metricTag,
                      })}
                      onFileSelect={(_file, fileIdx) => {
                        saveReturnState({
                          section: 'why-us',
                          folderId: diff.index,
                          scrollY: window.scrollY,
                        });
                        const fileKeys = ['architecture', 'core-principle', 'production-spec'];
                        const key = fileKeys[fileIdx] ?? 'core-principle';
                        router.push(`/principles/${diff.index}?file=${key}`);
                      }}
                      files={[
                        { name: diff.metricTag, meta: 'Architecture', art: folderArt },
                        { name: 'Core Principle', meta: `Pillar ${diff.index}` },
                        { name: 'Production Spec', meta: 'Verified' },
                      ]}
                    />
                  </div>

                  <div className="mt-4 pt-4 border-t border-(--border-subtle) group-hover:border-(--accent-primary) transition-colors duration-300 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-(--accent-soft)">
                        [{diff.index}] {diff.title}
                      </span>
                      <span className="font-mono-tech text-[9.5px] tracking-[0.14em] px-2 py-0.5 rounded-full border border-(--border-subtle) text-(--text-muted)">
                        {diff.metricTag}
                      </span>
                    </div>
                    <h3 className="font-serif-display italic font-light text-2xl sm:text-[1.65rem] leading-[1.15] text-(--text-primary)">
                      {diff.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-(--text-secondary) leading-relaxed">
                      {diff.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
