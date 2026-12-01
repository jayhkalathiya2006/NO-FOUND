'use client';

import React, { useMemo, useState } from 'react';
import CollapsingCards, { type CollapsingCardItem } from '@/components/ui/CollapsingCards';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';

const aboutPillars = [
  {
    idx: 1,
    id: 'who-we-are',
    wordmark: 'Who We Are',
    title: 'An AI-First Studio & Engineering Lab.',
    statement:
      'NO FOUND is an AI-first technology company combining artificial intelligence, engineering and creative technology to build what does not exist yet.',
    accent: 'Beyond conventional IT outsourcing — we architect digital originals.',
    img: '/images/about/01-who-we-are.jpg',
    gradient:
      'radial-gradient(circle at 75% 25%, #7C3AED 0%, #2E1065 48%, #0E0818 100%)',
  },
  {
    idx: 2,
    id: 'what-we-build',
    wordmark: 'What We Build',
    title: 'Intelligent Software & Spatial Web.',
    statement:
      'We engineer production AI applications, custom scalable platforms, fluid mobile experiences, and real-time 3D spatial web environments.',
    accent: 'Built for enterprise performance, longevity, and tactile responsiveness.',
    img: '/images/about/02-what-we-build.jpg',
    gradient:
      'radial-gradient(circle at 25% 30%, #6D28D9 0%, #1E1B4B 52%, #090612 100%)',
  },
  {
    idx: 3,
    id: 'approach',
    wordmark: 'Our Approach',
    title: 'Design the system. Choreograph the surface.',
    statement:
      'Every engagement unites systems architecture, AI workflow modeling, and interactive prototyping from day one with direct builder collaboration.',
    accent: 'Zero bloated layers — direct momentum between vision and execution.',
    img: '/images/about/03-our-approach.jpg',
    gradient:
      'radial-gradient(circle at 70% 20%, #860107 0%, #3B0764 50%, #0D0716 100%)',
  },
  {
    idx: 4,
    id: 'vision',
    wordmark: 'Our Vision',
    title: 'Software that thinks, adapts & captivates.',
    statement:
      'To build a future where machine intelligence is never bolted on as a gimmick—it lives seamlessly inside intuitive, deeply expressive interfaces.',
    accent: 'Clarity of engineering paired with unmistakable brand identity.',
    img: '/images/about/04-our-vision.svg',
    gradient:
      'radial-gradient(circle at 35% 25%, #A855F7 0%, #312E81 52%, #0B0814 100%)',
  },
  {
    idx: 5,
    id: 'philosophy',
    wordmark: 'Philosophy',
    title: 'Question defaults before writing line one.',
    statement:
      'Conventional templates build forgettable products. We dissect the fundamental constraint, then invent proprietary workflows and choreography.',
    accent: 'Continuous laboratory experimentation shipped cleanly in production.',
    img: '/images/about/05-philosophy.svg',
    gradient:
      'radial-gradient(circle at 65% 30%, #7C3AED 0%, #4C1D95 45%, #120921 100%)',
  },
] as const;

export function AboutSection() {
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const { scrollToSection } = useExperience();

  const cards: CollapsingCardItem[] = useMemo(
    () =>
      aboutPillars.map((p) => ({
        idx: p.idx,
        wordmark: p.wordmark,
        title: p.title,
        description: p.statement,
        accent: p.accent,
        img: p.img,
        gradient: p.gradient,
        ctaLabel: 'Initiate Project',
        onCtaClick: () => scrollToSection('contact'),
      })),
    [scrollToSection]
  );

  return (
    <section
      id="about"
      className="relative z-20 mt-[-35vh] pt-14 sm:pt-20 pb-24 sm:pb-32 px-5 sm:px-10 lg:px-16 rounded-t-[28px] sm:rounded-t-[36px] border-t border-border bg-background shadow-[0_-20px_60px_-15px_rgba(18,9,33,0.06)] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-soft)">
                [ 01 / ABOUT NO FOUND ]
              </span>
              <span className="h-px w-12 bg-border" />
            </div>

            <h2 className="leading-[0.94] tracking-[-0.03em]">
              <span className="block font-sans-display font-medium text-[clamp(2.5rem,6vw,5.25rem)] text-(--text-primary)">
                NOT HERE
              </span>
              <span className="block font-serif-display italic font-light text-[clamp(2.85rem,6.6vw,5.75rem)] text-(--accent-soft)">
                TO FOLLOW.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-lg sm:text-xl text-(--text-primary) leading-snug font-normal">
              NO FOUND is an AI-first technology company focused on building
              intelligent solutions, meaningful digital experiences and
              innovative software products.
            </p>
          </div>
        </div>

        {/* 5-Card Collapsing Accordion Showcase */}
        <CollapsingCards
          cards={cards}
          activeIdx={activeIdx}
          onActiveChange={setActiveIdx}
          onHoverSound={() => soundEngine.playHover()}
          onClickSound={() => soundEngine.playClick()}
        />

        {/* Studio Principles Three-Column Architecture */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          <div>
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-(--accent-soft) block mb-2">
              01 // ARCHITECTURAL INTEGRITY
            </span>
            <h4 className="font-sans-display text-lg font-medium text-(--text-primary) mb-2">
              Bespoke Systems, Zero Bloat
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We never wrap off-the-shelf templates or generic boilerplate. Every pipeline is engineered directly from business constraints to maximize throughput and responsiveness.
            </p>
          </div>
          <div>
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-(--accent-soft) block mb-2">
              02 // APPLIED MACHINE INTELLIGENCE
            </span>
            <h4 className="font-sans-display text-lg font-medium text-(--text-primary) mb-2">
              Frontier Models in Production
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Moving beyond speculative AI proofs-of-concept into hardened, reliable enterprise deployments with evaluation loops, structured outputs, and real-time inference.
            </p>
          </div>
          <div>
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-(--accent-soft) block mb-2">
              03 // TACTILE CHOREOGRAPHY
            </span>
            <h4 className="font-sans-display text-lg font-medium text-(--text-primary) mb-2">
              Human-First Interaction Craft
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Software should feel alive. We choreograph every transition, gesture, and audio cue to make advanced technology feel intuitive, calm, and unmistakably premium.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
