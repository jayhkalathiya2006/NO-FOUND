'use client';

import React, { useMemo, useState } from 'react';
import { labExperiments, type LabExperiment } from '@/data/lab';
import CollapsingCards, { type CollapsingCardItem } from '@/components/ui/CollapsingCards';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';

const LAB_VISUALS: Record<
  string,
  { img: string; gradient: string }
> = {
  'gen-ai-synthesis': {
    img: '/images/lab/01-generative-ai.jpg',
    gradient: 'radial-gradient(circle at 75% 25%, #7C3AED 0%, #2E1065 50%, #0D0718 100%)',
  },
  'computer-vision-mesh': {
    img: '/images/lab/02-computer-vision.jpg',
    gradient: 'radial-gradient(circle at 30% 25%, #A855F7 0%, #1E1B4B 52%, #090612 100%)',
  },
  'ai-agents-swarm': {
    img: '/images/lab/03-ai-agents.jpg',
    gradient: 'radial-gradient(circle at 70% 30%, #6D28D9 0%, #3B0764 50%, #0A0614 100%)',
  },
  'image-intelligence': {
    img: '/images/lab/04-image-intelligence.jpg',
    gradient: 'radial-gradient(circle at 65% 25%, #860107 0%, #4C1D95 48%, #0E0816 100%)',
  },
  'intelligent-automation': {
    img: '/images/lab/05-intelligent-automation.jpg',
    gradient: 'radial-gradient(circle at 35% 30%, #10B981 0%, #1E1B4B 52%, #0B0814 100%)',
  },
  'experimental-interfaces': {
    img: '/images/lab/06-experimental-interfaces.jpg',
    gradient: 'radial-gradient(circle at 75% 25%, #8B5CF6 0%, #312E81 50%, #0A0812 100%)',
  },
  '3d-web-technology': {
    img: '/images/lab/07-3d-web-technology.jpg',
    gradient: 'radial-gradient(circle at 50% 25%, #7C3AED 0%, #1E1B4B 55%, #080610 100%)',
  },
};

export function AILabSection() {
  const [selected, setSelected] = useState<LabExperiment>(labExperiments[0]);
  const { requestServiceQuote } = useExperience();

  const activeIdx = useMemo(() => {
    const idx = labExperiments.findIndex((e) => e.id === selected.id);
    return idx >= 0 ? idx + 1 : 1;
  }, [selected.id]);

  const labCards: CollapsingCardItem[] = useMemo(
    () =>
      labExperiments.map((exp, idx) => {
        const visual = LAB_VISUALS[exp.id] ?? {
          img: '/images/lab/07-3d-web-technology.jpg',
          gradient: 'radial-gradient(circle at 50% 25%, #7C3AED 0%, #1E1B4B 55%, #080610 100%)',
        };
        return {
          idx: idx + 1,
          wordmark: exp.title,
          title: `${exp.code} — ${exp.title}`,
          description: exp.description,
          accent: `${exp.parameters[0].value} · ${exp.parameters[1].value} · ${exp.parameters[2].value}`,
          img: visual.img,
          gradient: visual.gradient,
          ctaLabel: 'Initiate Lab',
          onCtaClick: () => requestServiceQuote(exp.title),
        };
      }),
    [requestServiceQuote]
  );

  return (
    <section
      id="ai-lab"
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-primary) text-(--text-primary) overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-8">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-primary) block mb-4">
              [ 04 / APPLIED R&amp;D LABORATORY ]
            </span>
            <h2 className="leading-[0.93] tracking-[-0.03em]">
              <span className="block font-sans-display font-semibold text-[clamp(2.4rem,6vw,5.1rem)] text-(--text-primary)">
                EXPERIMENTING
              </span>
              <span className="block font-serif-display italic font-light text-[clamp(2.65rem,6.4vw,5.6rem)] text-(--accent-soft)">
                BEYOND DEFAULTS.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-(--text-secondary) leading-relaxed">
              Our dedicated creative engineering lab investigating frontier inference,
              low-latency WebGPU shaders, autonomous agents, and spatial interfaces.
            </p>
          </div>
        </div>

        {/* Collapsing Cards Accordion */}
        <CollapsingCards
          cards={labCards}
          activeIdx={activeIdx}
          onActiveChange={(idx) => {
            const target = labExperiments[idx - 1];
            if (target) setSelected(target);
          }}
          onHoverSound={() => soundEngine.playHover()}
          onClickSound={() => soundEngine.playClick()}
        />
      </div>
    </section>
  );
}
