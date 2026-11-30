'use client';

import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, X } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { useExperience } from '@/context/ExperienceContext';
import { navLinks, siteConfig } from '@/lib/config';
import { soundEngine } from '@/lib/audio';

export function HeaderNav() {
  const {
    menuOpen,
    toggleMenu,
    setMenuOpen,
    activeSection,
    scrollToSection,
    setCursorMode,
  } = useExperience();

  const btnRef = useRef<HTMLButtonElement | null>(null);

  // Signature eye-nodes follow cursor smoothly with zero layout thrashing or React state re-renders
  useEffect(() => {
    let cx = 0;
    let cy = 0;

    const measure = () => {
      if (!btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const updateEyeDOM = () => {
      if (btnRef.current) {
        btnRef.current.style.setProperty('--eye-x', `${nextX.toFixed(2)}px`);
        btnRef.current.style.setProperty('--eye-y', `${nextY.toFixed(2)}px`);
      }
      rafId = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (cx === 0) measure();
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 280));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 280));
      nextX = dx * 2.4;
      nextY = dy * 2.2;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateEyeDOM);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('pointermove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-8 lg:px-10 py-4 sm:py-5 pointer-events-none">
        {/* Top-left Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          onMouseEnter={() => {
            setCursorMode('hide');
            soundEngine.playHover();
          }}
          onMouseLeave={() => setCursorMode('default')}
          aria-label="NO FOUND Home"
          className="pointer-events-auto rounded-full px-3 py-1.5 backdrop-blur-md bg-(--bg-glass) border border-(--border-subtle) transition-colors duration-300 hover:border-(--border-strong)"
        >
          <BrandMark variant="wordmark" />
        </a>

        {/* Top-right Minimal Nav + Theme Switch + Signature Menu Trigger */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full px-3 py-1.5 backdrop-blur-md bg-(--bg-glass) border border-(--border-subtle)"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                    soundEngine.playClick();
                  }}
                  onMouseEnter={() => {
                    setCursorMode('hide');
                    soundEngine.playHover();
                  }}
                  onMouseLeave={() => setCursorMode('default')}
                  className={`group relative px-3.5 py-1 rounded-full text-[13px] tracking-tight transition-all duration-300 ${
                    isActive
                      ? 'border border-(--accent-primary) text-(--text-primary) bg-(--accent-primary)/10'
                      : 'border border-transparent text-(--text-secondary) hover:text-(--text-primary)'
                  }`}
                >
                  <span className="nf-nav-flip" data-active={isActive}>
                    <span className="nf-nav-flip-primary">{item.label}</span>
                    <span className="nf-nav-flip-hover">{item.label}</span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Signature Circular Menu Button (Unseen-inspired responsive eyes -> X) */}
          <button
            ref={btnRef}
            type="button"
            onClick={toggleMenu}
            onMouseEnter={() => {
              setCursorMode('hide');
              soundEngine.playHover();
            }}
            onMouseLeave={() => setCursorMode('default')}
            aria-expanded={menuOpen}
            aria-controls="nf-overlay-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white shadow-[0_6px_24px_rgba(0,0,0,0.3)] transition-colors duration-300 cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-current transition-transform duration-100 will-change-transform"
                  style={{
                    transform: 'translate3d(var(--eye-x, 0px), var(--eye-y, 0px), 0)',
                  }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-current transition-transform duration-100 will-change-transform"
                  style={{
                    transform: 'translate3d(var(--eye-x, 0px), var(--eye-y, 0px), 0)',
                  }}
                />
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Right-Side Editorial Overlay Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs"
            />
            <motion.aside
              id="nf-overlay-menu"
              key="menu-panel"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Full navigation drawer"
              className="fixed top-0 right-0 bottom-0 z-55 w-full sm:w-[72vw] md:w-[48vw] lg:w-[42vw] max-w-165 bg-(--bg-drawer) text-(--text-drawer) flex flex-col justify-between px-7 sm:px-12 py-8 shadow-2xl overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] opacity-60">
                  NAVIGATION // 01–07
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-full bg-(--text-drawer) text-(--bg-drawer) hover:bg-(--accent-primary) hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Oversized Editorial Menu Links */}
              <nav className="my-8 flex flex-col gap-2.5 sm:gap-3.5" aria-label="Overlay links">
                {navLinks.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.04, duration: 0.45 }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                        soundEngine.playClick();
                      }}
                      onMouseEnter={() => soundEngine.playHover()}
                      className={`group flex items-baseline gap-4 py-1 border-b border-current/10 transition-all ${
                        isActive ? 'text-(--accent-primary)' : 'hover:text-(--accent-primary)'
                      }`}
                    >
                      <span className="font-mono-tech text-xs opacity-50 w-6">
                        {item.number}
                      </span>
                      <span className="font-serif-display text-4xl sm:text-5xl xl:text-[3.35rem] leading-[1.06] tracking-[-0.02em] transition-transform duration-300 group-hover:italic group-hover:translate-x-2">
                        {item.label}
                      </span>
                    </motion.a>
                  );
                })}

                {/* 07 Interactive 3D World / AI Lab */}
                <motion.a
                  href="#ai-lab"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.34, duration: 0.45 }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('ai-lab');
                    soundEngine.playClick();
                  }}
                  className="group flex items-baseline gap-4 py-1 border-b border-current/10 hover:text-(--accent-primary) transition-all"
                >
                  <span className="font-mono-tech text-xs opacity-50 w-6">07</span>
                  <span className="font-serif-display text-4xl sm:text-5xl xl:text-[3.35rem] leading-[1.06] tracking-[-0.02em] inline-flex items-center gap-3 group-hover:italic group-hover:translate-x-2 transition-transform duration-300">
                    World
                    <Globe className="w-7 h-7 opacity-75" />
                  </span>
                </motion.a>
              </nav>

              {/* Drawer Footer Metadata (Configurable email & socials only) */}
              <div className="pt-6 border-t border-current/15 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                <div className="space-y-1.5 text-sm">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] opacity-55">
                    Direct Inquiries
                  </p>
                  <a
                    href={`mailto:${siteConfig.projectsEmail}`}
                    className="block font-medium hover:text-(--accent-primary) transition-colors"
                  >
                    ↳ {siteConfig.projectsEmail}
                  </a>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="block opacity-75 hover:text-(--accent-primary) transition-colors"
                  >
                    ↳ {siteConfig.contactEmail}
                  </a>
                </div>

                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-x-4 gap-y-1 font-mono-tech text-[11px] uppercase tracking-[0.16em]">
                  {siteConfig.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-75 hover:opacity-100 hover:text-(--accent-primary) transition-colors"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
