'use client';

import React from 'react';
import { Globe, Volume2, VolumeX } from 'lucide-react';
import { useExperience } from '@/context/ExperienceContext';
import { siteConfig } from '@/lib/config';
import { soundEngine } from '@/lib/audio';

/**
 * Unseen-inspired fixed bottom HUD bar:
 * - Left: Audio equalizer toggle (muted by default) + quick AI Lab jump pill
 * - Center: Interactive 3D Lab Cosmos trigger
 * - Right: Copyright mark
 */
export function BottomHud() {
  const { audioEnabled, toggleAudio, scrollToSection, setCursorMode, entered, activeSection } =
    useExperience();

  if (!entered) return null;

  const isHero = activeSection === 'hero';

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-4 sm:left-8 lg:left-10 right-4 sm:right-8 lg:right-10 z-40 flex items-center justify-between pointer-events-none">
      {/* Bottom-left: Sound Toggle + AI Lab Quick Pill (visible on Hero like Unseen Studio) */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleAudio}
          onMouseEnter={() => setCursorMode('hide')}
          onMouseLeave={() => setCursorMode('default')}
          aria-pressed={audioEnabled}
          aria-label={audioEnabled ? 'Mute ambient audio' : 'Enable ambient audio'}
          title={audioEnabled ? 'Mute audio' : 'Enable spatial audio'}
          className="w-10 h-10 rounded-full bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white flex items-center justify-center shadow-[0_6px_22px_rgba(0,0,0,0.28)] transition-colors duration-300 cursor-pointer"
        >
          {audioEnabled ? (
            <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
              <span className="nf-eq-bar w-0.5 h-3 bg-current rounded-full" style={{ animationDelay: '0s' }} />
              <span className="nf-eq-bar w-0.5 h-3.5 bg-current rounded-full" style={{ animationDelay: '0.2s' }} />
              <span className="nf-eq-bar w-0.5 h-2 bg-current rounded-full" style={{ animationDelay: '0.35s' }} />
              <span className="nf-eq-bar w-0.5 h-3 bg-current rounded-full" style={{ animationDelay: '0.1s' }} />
            </span>
          ) : (
            <VolumeX className="w-4 h-4 opacity-80" />
          )}
        </button>

        {isHero && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              scrollToSection('ai-lab');
            }}
            onMouseEnter={() => {
              setCursorMode('hide');
              soundEngine.playHover();
            }}
            onMouseLeave={() => setCursorMode('default')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium backdrop-blur-md bg-(--bg-glass) border border-(--border-subtle) hover:border-(--accent-primary) text-(--text-primary) transition-all duration-300 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-(--accent-primary) hidden" aria-hidden="true" />
            <span>AI Innovation Lab</span>
            <span aria-hidden="true" className="text-(--accent-soft)">↘</span>
          </button>
        )}
      </div>

      {/* Bottom-center: World / Interactive 3D Lab Switch */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          scrollToSection('ai-lab');
        }}
        onMouseEnter={() => {
          setCursorMode('hide');
          soundEngine.playHover();
        }}
        onMouseLeave={() => setCursorMode('default')}
        aria-label="Jump to interactive 3D AI Lab Cosmos"
        title="Explore Interactive 3D Lab"
        className="pointer-events-auto w-10 h-10 rounded-full bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white flex items-center justify-center shadow-[0_6px_22px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-105 cursor-pointer"
      >
        <Globe className="w-4 h-4" />
      </button>

      {/* Bottom-right: Year Stamp */}
      <div className="pointer-events-auto hidden sm:flex items-center gap-2 rounded-full px-3.5 py-1.5 backdrop-blur-md bg-(--bg-glass) border border-(--border-subtle) font-mono-tech text-[11px] tracking-[0.14em] text-(--text-secondary)">
        <span className="w-1.5 h-1.5 rounded-full bg-(--accent-primary)" />
        <span>©{siteConfig.year}</span>
      </div>
    </div>
  );
}
