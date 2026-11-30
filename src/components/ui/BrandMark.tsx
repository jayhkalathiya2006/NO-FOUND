'use client';

import React from 'react';

interface BrandMarkProps {
  variant?: 'wordmark' | 'glyph';
  className?: string;
  inverted?: boolean;
}

/**
 * Bespoke geometric architectural wordmark & orbital void glyph for NO FOUND®.
 * Uses pure vector construction without generic icon clichés.
 */
export function BrandMark({
  variant = 'wordmark',
  className = '',
  inverted = false,
}: BrandMarkProps) {
  if (variant === 'glyph') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="NO FOUND emblem"
      >
        <defs>
          <linearGradient id="nfGlyphGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#860107" />
          </linearGradient>
        </defs>
        {/* Outer precision ring */}
        <circle
          cx="32"
          cy="32"
          r="25"
          stroke="url(#nfGlyphGrad)"
          strokeWidth="2.2"
          strokeDasharray="116 14"
          strokeLinecap="round"
        />
        {/* Inner diagonal void slash */}
        <path
          d="M14 48L50 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.9"
        />
        {/* Architectural N-frame */}
        <path
          d="M23 41V23L41 41V23"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Selective crimson node */}
        <circle cx="49" cy="17" r="2.6" fill="#860107" />
      </svg>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${
        inverted ? 'text-(--bg-primary)' : 'text-(--text-primary)'
      } ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nfWordmarkRing" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="58%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        <ellipse
          cx="20"
          cy="20"
          rx="16"
          ry="8.5"
          transform="rotate(-24 20 20)"
          stroke="url(#nfWordmarkRing)"
          strokeWidth="1.9"
        />
        <circle cx="20" cy="20" r="8.5" stroke="currentColor" strokeWidth="1.8" />
        <line x1="12" y1="28" x2="28" y2="12" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="32.5" cy="11.5" r="2" fill="#860107" />
      </svg>

      <span className="inline-flex items-baseline tracking-[-0.04em] leading-none">
        <span className="font-sans-display font-semibold text-[1.08rem] sm:text-[1.18rem]">
          NO
        </span>
        <span className="font-serif-display italic font-light text-[1.24rem] sm:text-[1.35rem] ml-[0.14em] text-(--accent-primary)">
          FOUND
        </span>
        <sup className="font-mono-tech text-[0.55rem] ml-0.5 top-[-0.75em] opacity-75">
          ®
        </sup>
      </span>
    </span>
  );
}
