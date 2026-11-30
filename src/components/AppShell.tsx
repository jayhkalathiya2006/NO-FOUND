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
import { ProcessAndWhySection } from '@/components/sections/ProcessAndWhySection';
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
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1,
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
    }, 120);

    return () => {
      window.clearTimeout(timer);
      gsap.ticker.remove(update);
      lenis.destroy();
      delete (window as unknown as { __nfLenis?: Lenis }).__nfLenis;
    };
  }, [entered, reducedMotion]);

  return (
    <div
      className={`relative bg-(--bg-primary) text-(--text-primary) ${
        entered ? 'min-h-screen' : 'h-screen overflow-hidden'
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
        <ProcessAndWhySection />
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
