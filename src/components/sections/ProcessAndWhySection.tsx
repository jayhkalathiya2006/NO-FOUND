'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { differentiators, processSteps } from '@/data/lab';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ProcessAndWhySection() {
  const { reducedMotion } = useExperience();
  const processContainerRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredWhy, setHoveredWhy] = useState<number>(0);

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

      {/* 12. WHY NO FOUND — Interactive Architectural Layout */}
      <section
        id="why-us"
        className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-surface) overflow-hidden"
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {differentiators.map((diff, idx) => {
              const active = hoveredWhy === idx;
              return (
                <div
                  key={diff.index}
                  onMouseEnter={() => {
                    setHoveredWhy(idx);
                    soundEngine.playHover();
                  }}
                  className={`group relative rounded-2xl border p-7 sm:p-8 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-64 ${
                    active
                      ? 'border-(--border-strong) bg-(--bg-surface) shadow-(--card-shadow) -translate-y-0.5'
                      : 'border-(--border-subtle) bg-(--bg-elevated)/70 hover:border-(--border-strong)'
                  }`}
                >
                  <div className="relative z-10 flex items-center justify-between mb-8">
                    <span className="font-mono-tech text-xs text-(--accent-soft)">
                      [{diff.index}]
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] px-2.5 py-1 rounded-full border border-(--border-subtle) text-(--text-muted)">
                      {diff.metricTag}
                    </span>
                  </div>

                  <div className="relative z-10 space-y-2.5">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-(--accent-soft)">
                      {diff.title}
                    </div>
                    <h3 className="font-serif-display italic font-light text-2xl sm:text-[1.75rem] leading-[1.12] text-(--text-primary)">
                      {diff.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-(--text-secondary) leading-relaxed pt-1">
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
