'use client';

/* eslint-disable @next/next/no-img-element */

import React from 'react';

interface BrandMarkProps {
  variant?: 'wordmark' | 'glyph';
  className?: string;
  inverted?: boolean;
}

/**
 * Official NO FOUND® brand logo & wordmark.
 */
export function BrandMark({
  variant = 'wordmark',
  className = '',
  inverted = false,
}: BrandMarkProps) {
  if (variant === 'glyph') {
    return (
      <img
        src="/images/logo.jpg"
        alt="NO FOUND emblem"
        className={`${className} object-contain rounded-lg`}
        draggable={false}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${
        inverted ? 'text-(--bg-primary)' : 'text-(--text-primary)'
      } ${className}`}
    >
      <img
        src="/images/logo.jpg"
        alt="NO FOUND logo"
        className="w-8 h-8 shrink-0 object-contain rounded-lg mix-blend-multiply"
        draggable={false}
      />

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
