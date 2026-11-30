'use client';

import React, { useState } from 'react';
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
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';

function CategoryVisualBadge({ style }: { style: ServiceCategory['visualStyle'] }) {
  if (style === 'neural') {
    return (
      <div className="w-12 h-12 rounded-xl border border-(--border-subtle) bg-(--bg-elevated) flex items-center justify-center">
        <BrainCircuit className="w-5 h-5 text-(--accent-primary)" />
      </div>
    );
  }
  if (style === 'engineering') {
    return (
      <div className="w-12 h-12 rounded-xl border border-(--border-subtle) bg-(--bg-elevated) flex items-center justify-center">
        <Code2 className="w-5 h-5 text-(--accent-primary)" />
      </div>
    );
  }
  if (style === 'webgl') {
    return (
      <div className="w-12 h-12 rounded-xl border border-(--border-subtle) bg-(--bg-elevated) flex items-center justify-center">
        <Sparkles className="w-5 h-5 text-(--accent-primary)" />
      </div>
    );
  }
  return (
    <div className="w-12 h-12 rounded-xl border border-(--border-subtle) bg-(--bg-elevated) flex items-center justify-center">
      <Workflow className="w-5 h-5 text-(--accent-primary)" />
    </div>
  );
}


export function ServicesSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(serviceCategories[0].id);
  const [selectedService, setSelectedService] = useState<ServiceItem>(
    serviceCategories[0].services[0]
  );
  const { requestServiceQuote } = useExperience();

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
      className="relative py-24 sm:py-36 px-5 sm:px-10 lg:px-16 border-t border-(--border-subtle) bg-(--bg-surface) overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-(--accent-primary)">
                [ 02 / CAPABILITIES &amp; SERVICES ]
              </span>
              <span className="h-px w-12 bg-(--border-strong)" />
            </div>
            <h2 className="leading-[0.95] tracking-[-0.03em]">
              <span className="font-sans-display font-medium text-[clamp(2.25rem,5.2vw,4.5rem)] text-(--text-primary)">
                Intelligent{' '}
              </span>
              <span className="font-serif-display italic font-light text-[clamp(2.4rem,5.6vw,4.85rem)] text-(--accent-primary)">
                Engineering
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-(--text-secondary) leading-relaxed">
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
                className={`group text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-(--accent-primary) bg-(--bg-elevated) shadow-(--card-shadow)'
                    : 'border-(--border-subtle) bg-(--bg-primary)/55 hover:border-(--border-strong)'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[11px] tracking-[0.18em] text-(--accent-primary)">
                    {cat.number}
                  </span>
                  <span className="font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full border border-(--border-subtle) text-(--text-muted)">
                    {cat.services.length} services
                  </span>
                </div>
                <div className="font-sans-display font-semibold text-base sm:text-lg text-(--text-primary) group-hover:text-(--accent-primary) transition-colors">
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
            <div className="flex items-center gap-4 rounded-2xl border border-(--border-subtle) bg-(--bg-elevated) p-5">
              <CategoryVisualBadge style={activeCategory.visualStyle} />
              <div>
                <h3 className="font-sans-display font-semibold text-lg text-(--text-primary)">
                  {activeCategory.name}
                </h3>
                <p className="text-xs sm:text-sm text-(--text-secondary)">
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
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {activeCategory.services.map((srv, idx) => {
                  const isFocused = selectedService.id === srv.id;
                  return (
                    <div
                      key={srv.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setSelectedService(srv);
                        soundEngine.playClick();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedService(srv);
                        }
                      }}
                      onMouseEnter={() => {
                        setSelectedService(srv);
                        soundEngine.playHover();
                      }}
                      className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-42 ${
                        isFocused
                          ? 'border-(--border-strong) bg-(--bg-surface) shadow-md -translate-y-0.5'
                          : 'border-(--border-subtle) bg-(--bg-surface)/90 hover:border-(--border-strong) hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="relative z-10 flex items-start justify-between gap-2 mb-3">
                        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-(--text-muted)">
                          {activeCategory.number}.{String(idx + 1).padStart(2, '0')}
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isFocused
                              ? 'text-(--accent-neon) translate-x-0.5 -translate-y-0.5'
                              : 'text-(--text-muted) group-hover:text-(--text-primary)'
                          }`}
                        />
                      </div>

                      <div className="relative z-10">
                        <h4 className="font-sans-display font-medium text-base text-(--text-primary) mb-1.5">
                          {srv.title}
                        </h4>
                        <p className="text-xs text-(--text-secondary) leading-relaxed line-clamp-2">
                          {srv.summary}
                        </p>
                      </div>

                      <div className="relative z-10 mt-4 pt-3 border-t border-(--border-subtle) flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-(--accent-primary)">
                          Inspect Details
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            requestServiceQuote(srv.title);
                          }}
                          className="font-mono-tech text-[10px] uppercase tracking-wider text-(--text-primary) hover:text-(--accent-neon) underline underline-offset-4 cursor-pointer"
                        >
                          Inquire ↘
                        </button>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Live Service Blueprint Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-7 sm:p-9 shadow-(--card-shadow) relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-between mb-6">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--accent-soft)">
                <Cpu className="w-3.5 h-3.5" />
                SERVICE BLUEPRINT
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#860107]/20 border border-[#860107]/45 text-(--text-primary)">
                <span className="w-1.5 h-1.5 rounded-full bg-[#860107]" />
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

              <p className="text-sm sm:text-base text-(--text-secondary) leading-relaxed mb-7">
                {selectedService.summary}
              </p>

              <div className="space-y-5 mb-8">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-(--text-muted) mb-2.5 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-(--accent-primary)" />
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

                <div className="rounded-2xl border border-(--border-subtle) bg-(--bg-primary)/70 p-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-(--text-muted) mb-1">
                    Architecture Stack
                  </div>
                  <div className="font-mono-tech text-xs text-(--accent-primary) leading-relaxed">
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
      </div>
    </section>
  );
}
