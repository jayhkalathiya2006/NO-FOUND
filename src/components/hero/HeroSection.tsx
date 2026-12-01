'use client';

import HelixRibbonHero from '@/components/hero/HelixRibbonHero';
import { siteConfig } from '@/lib/config';

export function HeroSection() {
  return (
    <HelixRibbonHero
      screens={3}
      greeting="Hey, we're"
      name="NO FOUND"
      portrait="/helix/portrait.svg"
      portraitAlt={`${siteConfig.brandName} brand mark`}
      brand={siteConfig.brandName}
      count="( 12 projects )"
      bio="NO FOUND is an AI-first technology and creative innovation studio building intelligent software, WebGL experiences, and enduring digital products."
      scrollHint="Scroll down"
      cta={{ label: 'Start a project', href: '#contact' }}
      background="var(--bg-primary)"
      foreground="var(--text-primary)"
      showNav={false}
    />
  );
}
