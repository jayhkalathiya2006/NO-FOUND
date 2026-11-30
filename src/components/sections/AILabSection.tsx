'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { labExperiments, type LabExperiment } from '@/data/lab';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';

const LabCosmosCanvas = dynamic(
  () => import('@/components/webgl/LabCosmosCanvas').then((m) => m.LabCosmosCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-(--bg-elevated) text-xs font-mono-tech text-(--accent-primary)">
        INITIALIZING LAB COSMOS...
      </div>
    ),
  }
);

export function AILabSection() {
  const [selected, setSelected] = useState<LabExperiment>(labExperiments[0]);
  const [mountCanvas, setMountCanvas] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { setCursorMode, requestServiceQuote } = useExperience();

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setMountCanvas(entries[0].isIntersecting);
      },
      { rootMargin: '280px 0px', threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="ai-lab"
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-primary) text-(--text-primary) overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-16">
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

        {/* Experimental Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive 3D Cosmos Stage */}
          <div
            ref={stageRef}
            onMouseEnter={() => setCursorMode('explore')}
            onMouseLeave={() => setCursorMode('default')}
            className="lg:col-span-7 relative rounded-2xl border border-(--border-subtle) bg-(--bg-elevated) overflow-hidden min-h-95 sm:min-h-120 shadow-md"
          >
            {mountCanvas ? (
              <LabCosmosCanvas shaderMode={selected.shaderMode} />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-(--bg-elevated)" />
            )}

            {/* Live HUD Overlay */}
            <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-(--bg-surface)/90 border border-(--border-subtle) font-mono-tech text-[10px] tracking-[0.18em] text-(--text-primary) backdrop-blur-md">
                {`${selected.code} // ${selected.shaderMode.toUpperCase()} FIELD`}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#860107]/15 border border-[#860107]/30 font-mono-tech text-[10px] tracking-[0.16em] text-(--text-primary) backdrop-blur-md">
                INTERACTIVE SHADER
              </span>
            </div>
          </div>

          {/* Right: 7 Interactive Lab Modules */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              {labExperiments.map((exp) => {
                const isSelected = exp.id === selected.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => {
                      setSelected(exp);
                      soundEngine.playClick();
                    }}
                    onMouseEnter={() => {
                      setSelected(exp);
                      soundEngine.playHover();
                    }}
                    className={`w-full text-left rounded-xl border px-4 py-3.5 transition-all duration-300 cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-(--accent-primary) bg-(--bg-elevated)'
                        : 'border-(--border-subtle) bg-(--bg-surface)/80 hover:border-(--border-strong)'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-tech text-[10px] text-(--accent-primary)">
                          {exp.code}
                        </span>
                        <span className="font-sans-display font-medium text-sm sm:text-base text-(--text-primary)">
                          {exp.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-(--text-muted) mt-0.5">
                        {exp.domain}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[9.5px] uppercase px-2.5 py-1 rounded-full bg-(--bg-elevated) border border-(--border-subtle) text-(--text-secondary)">
                      {exp.shaderMode}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Experiment Telemetry Card */}
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl border border-(--border-subtle) bg-(--bg-surface) p-5 space-y-4 shadow-(--card-shadow)"
            >
              <p className="text-xs sm:text-sm text-(--text-secondary) leading-relaxed">
                {selected.description}
              </p>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-(--border-subtle)">
                {selected.parameters.map((p) => (
                  <div key={p.label}>
                    <div className="font-mono-tech text-[9px] uppercase tracking-wider text-(--text-muted)">
                      {p.label}
                    </div>
                    <div className="text-xs font-medium text-(--text-primary) mt-0.5">
                      {p.value}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => requestServiceQuote(selected.title)}
                className="w-full py-2.5 rounded-full bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Initiate {selected.title} Engagement ↘
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
