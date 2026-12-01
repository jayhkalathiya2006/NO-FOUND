'use client';

import HelixRibbonHero from '@/components/hero/HelixRibbonHero';
import { HeroSentinelEyes } from '@/components/hero/HeroSentinelEyes';
import { siteConfig } from '@/lib/config';

export function HeroSection() {
  return (
    <HelixRibbonHero
      screens={1.65}
      greeting="Hey, we're"
      name="NO FOUND"
      portrait="/helix/eyes-card.png"
      portraitAlt={`${siteConfig.brandName} brand mark`}
      portraitNode={<HeroSentinelEyes />}
      brand={siteConfig.brandName}
      count=""
      bio="NO FOUND is an AI-first technology and creative innovation studio building intelligent software, WebGL experiences, and enduring digital products."
      scrollHint="Scroll down"
      cta={{ label: 'Start a project', href: '#contact' }}
      background="var(--bg-primary)"
      foreground="var(--text-primary)"
      showNav={false}
    />
  );
}
