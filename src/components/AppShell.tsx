'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExperienceProvider, useExperience } from '@/context/ExperienceContext';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { IntroExperience } from '@/components/intro/IntroExperience';
import { HeaderNav } from '@/components/navigation/HeaderNav';
import { BottomHud } from '@/components/navigation/BottomHud';
import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { ProjectDetailModal } from '@/components/projects/ProjectDetailModal';
import { AILabSection } from '@/components/sections/AILabSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { FooterSection } from '@/components/sections/FooterSection';
import { LegalModal } from '@/components/ui/LegalModal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function ExperienceViewport() {
  const { entered, reducedMotion } = useExperience();

  // Initialize smooth Lenis scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (!entered || reducedMotion) return;
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: false,
      touchMultiplier: 1.1,
    });

    (window as unknown as { __nfLenis?: Lenis }).__nfLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(500, 33);

    const timer = window.setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 150);

    let resizeTimer = 0;
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            lenis.resize();
            ScrollTrigger.refresh();
          }, 150);
        })
        : null;
    ro?.observe(document.body);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(resizeTimer);
      ro?.disconnect();
      gsap.ticker.remove(update);
      lenis.destroy();
      delete (window as unknown as { __nfLenis?: Lenis }).__nfLenis;
    };
  }, [entered, reducedMotion]);

  return (
    <div
      className={`relative bg-background text-(--text-primary) ${entered ? 'min-h-screen' : 'h-screen overflow-hidden'
        }`}
    >
      {/* Subtle Tactile Film Grain */}
      <div className="nf-grain" aria-hidden="true" />

      <CustomCursor />
      <IntroExperience />
      <HeaderNav />

      <main id="main-content" className={entered ? 'opacity-100' : 'opacity-95'}>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <AILabSection />
        <TeamSection />
        <ContactSection />
      </main>

      <FooterSection />
      <BottomHud />
      <ProjectDetailModal />
      <LegalModal />
    </div>
  );
}

export function AppShell() {
  return (
    <ExperienceProvider>
      <ExperienceViewport />
    </ExperienceProvider>
  );
}
