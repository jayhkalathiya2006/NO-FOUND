'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';

const aboutPillars = [
  {
    id: 'who-we-are',
    code: '01',
    label: 'Who We Are',
    title: 'An AI-First Studio & Engineering Lab.',
    statement:
      'NO FOUND is an AI-first technology company combining artificial intelligence, engineering and creative technology to build what does not exist yet.',
    accent: 'Beyond conventional IT outsourcing — we architect digital originals.',
  },
  {
    id: 'what-we-build',
    code: '02',
    label: 'What We Build',
    title: 'Intelligent Software, Autonomous Systems & Spatial Web.',
    statement:
      'We engineer production AI applications, custom scalable platforms, fluid mobile experiences, and real-time 3D spatial web environments.',
    accent: 'Built for enterprise performance, longevity, and tactile responsiveness.',
  },
  {
    id: 'approach',
    code: '03',
    label: 'Our Approach',
    title: 'Design the system. Choreograph the surface.',
    statement:
      'Every engagement unites systems architecture, AI workflow modeling, and interactive prototyping from day one with direct builder collaboration.',
    accent: 'Zero bloated layers — direct momentum between vision and execution.',
  },
  {
    id: 'vision',
    code: '04',
    label: 'Our Vision',
    title: 'Software that thinks, adapts & captivates.',
    statement:
      'To build a future where machine intelligence is never bolted on as a gimmick—it lives seamlessly inside intuitive, deeply expressive interfaces.',
    accent: 'Clarity of engineering paired with unmistakable brand identity.',
  },
  {
    id: 'philosophy',
    code: '05',
    label: 'Innovation Philosophy',
    title: 'Question defaults before writing line one.',
    statement:
      'Conventional templates build forgettable products. We dissect the fundamental constraint, then invent proprietary workflows and choreography.',
    accent: 'Continuous laboratory experimentation shipped cleanly in production.',
  },
] as const;

export function AboutSection() {
  const [activeId, setActiveId] = useState<string>('who-we-are');
  const { scrollToSection } = useExperience();

  const current =
    aboutPillars.find((p) => p.id === activeId) ?? aboutPillars[0];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-primary) overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-soft)">
                [ 01 / ABOUT NO FOUND ]
              </span>
              <span className="h-px w-12 bg-(--border-subtle)" />
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7 }}
              className="leading-[0.94] tracking-[-0.03em]"
            >
              <span className="block font-sans-display font-medium text-[clamp(2.5rem,6vw,5.25rem)] text-(--text-primary)">
                NOT HERE
              </span>
              <span className="block font-serif-display italic font-light text-[clamp(2.85rem,6.6vw,5.75rem)] text-(--accent-soft)">
                TO FOLLOW.
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <p className="text-lg sm:text-xl text-(--text-primary) leading-snug font-normal">
              NO FOUND is an AI-first technology company focused on building
              intelligent solutions, meaningful digital experiences and
              innovative software products.
            </p>
          </motion.div>
        </div>

        {/* Interactive Visual Storytelling Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Pillar Selector */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-(--border-subtle) border-y border-(--border-subtle)">
            {aboutPillars.map((pillar) => {
              const selected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    setActiveId(pillar.id);
                    soundEngine.playClick();
                  }}
                  onMouseEnter={() => {
                    setActiveId(pillar.id);
                    soundEngine.playHover();
                  }}
                  className={`group w-full text-left py-4 sm:py-5 px-3 flex items-center justify-between transition-all duration-300 cursor-pointer ${
                    selected
                      ? 'bg-(--accent-primary)/8 text-(--text-primary)'
                      : 'text-(--text-muted) hover:text-(--text-primary)'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono-tech text-[10px] text-(--accent-soft)">
                      {pillar.code}
                    </span>
                    <span className="font-sans-display text-base sm:text-lg font-medium tracking-tight">
                      {pillar.label}
                    </span>
                  </div>
                  <span
                    className={`font-mono-tech text-xs transition-transform duration-300 ${
                      selected ? 'translate-x-1 text-(--accent-soft)' : 'opacity-40'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Editorial Showcase Card */}
          <div className="lg:col-span-7 rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative shadow-(--card-shadow)">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between border-b border-(--border-subtle) pb-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--accent-soft)">
                  {`// ${current.code} — ${current.label}`}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#860107]" />
              </div>

              <h3 className="font-sans-display font-medium text-2xl sm:text-3xl lg:text-4xl leading-tight text-(--text-primary)">
                {current.title}
              </h3>

              <p className="text-base sm:text-lg text-(--text-secondary) leading-relaxed">
                {current.statement}
              </p>

              <div className="p-4 sm:p-5 rounded-xl bg-(--bg-elevated) border border-(--border-subtle)">
                <p className="font-mono-tech text-xs sm:text-sm text-(--accent-soft) leading-relaxed">
                  ↳ {current.accent}
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-8 mt-8 border-t border-(--border-subtle) flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-(--text-muted)">
                NO FOUND® ORIGINALS
              </span>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-(--text-primary) hover:text-(--accent-soft) transition-colors cursor-pointer"
              >
                <span>Initiate Project</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Studio Principles Three-Column Architecture */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-(--border-subtle) grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          <div>
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-(--accent-soft) block mb-2">
              01 // ARCHITECTURAL INTEGRITY
            </span>
            <h4 className="font-sans-display text-lg font-medium text-(--text-primary) mb-2">
              Bespoke Systems, Zero Bloat
            </h4>
            <p className="text-sm text-(--text-secondary) leading-relaxed">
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
            <p className="text-sm text-(--text-secondary) leading-relaxed">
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
            <p className="text-sm text-(--text-secondary) leading-relaxed">
              Software should feel alive. We choreograph every transition, gesture, and audio cue to make advanced technology feel intuitive, calm, and unmistakably premium.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
