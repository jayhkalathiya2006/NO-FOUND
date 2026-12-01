'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { useExperience } from '@/context/ExperienceContext';
import { siteConfig } from '@/lib/config';

/**
 * Fixed bottom HUD bar:
 * - Center: Interactive 3D Lab Cosmos trigger
 * - Right: Copyright mark
 */
export function BottomHud() {
  const { scrollToSection, setCursorMode, entered } = useExperience();

  if (!entered) return null;

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-4 sm:left-8 lg:left-10 right-4 sm:right-8 lg:right-10 z-40 flex items-center justify-between pointer-events-none">
      {/* Left spacer to keep center globe aligned */}
      <div aria-hidden="true" className="hidden sm:block w-16" />

      {/* Bottom-center: World / Interactive 3D Lab Switch */}
      <button
        type="button"
        onClick={() => scrollToSection('ai-lab')}
        onMouseEnter={() => setCursorMode('hide')}
        onMouseLeave={() => setCursorMode('default')}
        aria-label="Jump to interactive 3D AI Lab Cosmos"
        title="Explore Interactive 3D Lab"
        className="pointer-events-auto w-10 h-10 rounded-full bg-(--pill-bg) text-(--pill-text) hover:bg-ring hover:text-white flex items-center justify-center shadow-[0_6px_22px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-105 cursor-pointer"
      >
        <Globe className="w-4 h-4" />
      </button>

      {/* Bottom-right: Year Stamp */}
      <div className="pointer-events-auto hidden sm:flex items-center gap-2 rounded-full px-3.5 py-1.5 backdrop-blur-md bg-(--bg-glass) border border-border font-mono-tech text-[11px] tracking-[0.14em] text-muted-foreground">
        <span className="w-1.5 h-1.5 rounded-full bg-ring" />
        <span>©{siteConfig.year}</span>
      </div>
    </div>
  );
}
