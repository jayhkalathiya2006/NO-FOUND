'use client';

import React, { useRef, useState } from 'react';
import { soundEngine } from '@/lib/audio';
import { useExperience } from '@/context/ExperienceContext';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'pill' | 'outline' | 'ghost';
  arrow?: boolean;
  className?: string;
}

export function MagneticButton({
  children,
  variant = 'pill',
  arrow = false,
  className = '',
  onClick,
  onMouseEnter,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { setCursorMode, reducedMotion } = useExperience();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  const handleEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    setCursorMode('hide');
    soundEngine.playHover();
    onMouseEnter?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    setCursorMode('default');
    onMouseLeave?.(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playClick();
    onClick?.(e);
  };

  const variantClasses =
    variant === 'pill'
      ? 'bg-(--pill-bg) text-(--pill-text) hover:bg-(--pill-hover-bg) hover:text-(--pill-hover-text) shadow-[0_8px_32px_rgba(139,92,246,0.22)]'
      : variant === 'outline'
      ? 'border border-(--border-strong) bg-(--bg-glass) text-(--text-primary) hover:border-(--accent-neon) hover:bg-(--accent-primary) hover:text-white backdrop-blur-md'
      : 'text-(--text-primary) hover:text-(--accent-soft)';

  return (
    <button
      ref={ref}
      type="button"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-all duration-300 ease-out cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent-neon) ${variantClasses} ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {arrow && (
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          >
            ↘
          </span>
        )}
      </span>
    </button>
  );
}
