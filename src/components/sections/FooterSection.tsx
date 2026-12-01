'use client';

import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/BrandMark';
import { useExperience } from '@/context/ExperienceContext';
import { navLinks, siteConfig } from '@/lib/config';
import { serviceCategories } from '@/data/services';
import { projects } from '@/data/projects';

export function FooterSection() {
  const { scrollToSection, setActiveProject, setLegalDoc } =
    useExperience();

  return (
    <footer className="relative border-t border-(--border-subtle) bg-(--bg-surface) text-(--text-primary) pt-20 pb-24 sm:pb-20 px-5 sm:px-10 lg:px-16 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-(--border-subtle)">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <BrandMark variant="wordmark" />
            <p className="text-sm text-(--text-secondary) leading-relaxed max-w-xs">
              AI-first technology and creative innovation studio building intelligent
              software, WebGL experiences, and enduring digital products.
            </p>
            <div className="pt-2 space-y-1 text-xs font-mono-tech text-(--text-muted)">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="block hover:text-(--accent-primary) transition-colors"
              >
                {siteConfig.contactEmail}
              </a>
              {siteConfig.projectsEmail !== siteConfig.contactEmail && (
                <a
                  href={`mailto:${siteConfig.projectsEmail}`}
                  className="block hover:text-(--accent-primary) transition-colors"
                >
                  {siteConfig.projectsEmail}
                </a>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--text-muted)">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="text-(--text-secondary) hover:text-(--accent-primary) transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--text-muted)">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className="text-(--text-secondary) hover:text-(--accent-primary) transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects + Socials Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-(--text-muted)">
              Selected Projects
            </h4>
            <ul className="space-y-2 text-sm">
              {projects.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setActiveProject(p)}
                    className="text-left text-(--text-secondary) hover:text-(--accent-primary) transition-colors cursor-pointer"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal & Social Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-(--text-muted)">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {siteConfig.year} NO FOUND®. All rights reserved.</span>
            <Link
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                setLegalDoc('privacy');
              }}
              className="hover:text-(--accent-primary) underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                setLegalDoc('terms');
              }}
              className="hover:text-(--accent-primary) underline underline-offset-4 transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono-tech uppercase tracking-[0.14em] text-[11px]">
            {siteConfig.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-(--accent-primary) transition-colors"
              >
                {soc.label}
              </a>
            ))}
          </div>
        </div>

        {/* Oversized Animated Monumental Brand Treatment */}
        <div className="pt-6 sm:pt-10 select-none overflow-hidden">
          <div className="group flex items-baseline justify-center tracking-[-0.055em] leading-[0.82] text-center">
            <span className="font-sans-display font-bold text-[15vw] sm:text-[13.5vw] text-(--text-primary)/90 transition-transform duration-700 group-hover:-translate-x-2">
              NO
            </span>
            <span className="font-serif-display italic font-light text-[16vw] sm:text-[14.5vw] ml-[0.14em] bg-linear-to-r from-(--accent-primary) via-(--accent-neon) to-(--accent-crimson) bg-clip-text text-transparent transition-transform duration-700 group-hover:translate-x-2">
              FOUND
            </span>
            <sup className="font-mono-tech text-[3.2vw] sm:text-[2.4vw] text-(--accent-primary) top-[-3.5vw]">
              ®
            </sup>
          </div>
        </div>
      </div>
    </footer>
  );
}
