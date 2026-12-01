'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const subscribeReduced = (cb: () => void) => {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const m = window.matchMedia('(prefers-reduced-motion: reduce)');
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const getReduced = () =>
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/**
 * Transparent, animated Sentinel Eyes for the Hero headline:
 * - Zero-rerender RAF loop mutating SVG transforms directly
 * - Smooth damped cursor-tracking gaze parallax
 * - Organic periodic blinking & idle breathing float
 * - Auto-pauses when scrolled out of the viewport
 */
export function HeroSentinelEyes() {
  const reducedMotion = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const [blink, setBlink] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<SVGGElement | null>(null);
  const irisLRef = useRef<SVGGElement | null>(null);
  const irisRRef = useRef<SVGGElement | null>(null);
  const glintLRef = useRef<SVGGElement | null>(null);
  const glintRRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    let visible = true;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    const start = performance.now();

    const onMove = (e: MouseEvent) => {
      target.x = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
      target.y = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
    };

    const tick = (now: number) => {
      if (!visible) {
        frame = 0;
        return;
      }
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;

      const t = (now - start) / 1000;
      const breath = Math.sin(t * 1.45) * 2.2;

      const orbX = current.x * 4.5;
      const orbY = current.y * 3.0 + breath;
      const irisX = current.x * 11.5;
      const irisY = current.y * 8.5;
      const glintX = current.x * 2.2;
      const glintY = current.y * 1.8;

      orbRef.current?.setAttribute('transform', `translate(${orbX.toFixed(2)}, ${orbY.toFixed(2)})`);
      irisLRef.current?.setAttribute('transform', `translate(${irisX.toFixed(2)}, ${irisY.toFixed(2)})`);
      irisRRef.current?.setAttribute('transform', `translate(${(irisX * 1.06).toFixed(2)}, ${(irisY * 1.06).toFixed(2)})`);
      glintLRef.current?.setAttribute('transform', `translate(${glintX.toFixed(2)}, ${glintY.toFixed(2)})`);
      glintRRef.current?.setAttribute('transform', `translate(${(glintX * 1.05).toFixed(2)}, ${(glintY * 1.05).toFixed(2)})`);

      frame = requestAnimationFrame(tick);
    };

    const io =
      typeof IntersectionObserver !== 'undefined' && rootRef.current
        ? new IntersectionObserver((entries) => {
            visible = Boolean(entries[entries.length - 1]?.isIntersecting);
            if (visible && !frame) {
              frame = requestAnimationFrame(tick);
            }
          })
        : null;

    if (rootRef.current && io) io.observe(rootRef.current);
    window.addEventListener('mousemove', onMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      io?.disconnect();
      window.removeEventListener('mousemove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    let timeoutId = 0;
    const interval = window.setInterval(() => {
      setBlink(true);
      timeoutId = window.setTimeout(() => setBlink(false), 145);
    }, 3600);
    return () => {
      window.clearInterval(interval);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="w-full h-full flex items-center justify-center pointer-events-none select-none">
      <svg
        viewBox="44 22 192 156"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter id="heroEyeShadowL" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#3B1768" floodOpacity="0.24" />
          </filter>
          <filter id="heroEyeShadowR" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="-8" dy="6" stdDeviation="7" floodColor="#0C081A" floodOpacity="0.38" />
          </filter>

          <radialGradient id="heroEyeL" cx="34%" cy="28%" r="72%" fx="26%" fy="20%">
            <stop offset="0%" stopColor="#2A2140" />
            <stop offset="28%" stopColor="#1B152B" />
            <stop offset="65%" stopColor="#0E0B19" />
            <stop offset="90%" stopColor="#06050C" />
            <stop offset="100%" stopColor="#1F1535" />
          </radialGradient>

          <linearGradient id="heroDarkSheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#C4B5FD" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroDarkRim" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.65" />
          </linearGradient>

          <radialGradient id="heroEyeR" cx="34%" cy="28%" r="72%" fx="26%" fy="20%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FAF8FF" />
            <stop offset="68%" stopColor="#ECE4FA" />
            <stop offset="88%" stopColor="#DDD2F4" />
            <stop offset="100%" stopColor="#C6B5EC" />
          </radialGradient>

          <linearGradient id="heroLightSheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroLightRim" x1="120" y1="30" x2="240" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
          </linearGradient>

          <radialGradient id="heroIris" cx="38%" cy="36%" r="62%">
            <stop offset="0%" stopColor="#DDD6FE" />
            <stop offset="28%" stopColor="#A855F7" />
            <stop offset="70%" stopColor="#7C3AED" />
            <stop offset="90%" stopColor="#4C1D95" />
            <stop offset="100%" stopColor="#080210" />
          </radialGradient>
        </defs>

        <g ref={orbRef} transform="translate(0, 0)">
          {/* Left Smoked Obsidian Eye */}
          <g filter="url(#heroEyeShadowL)">
            <ellipse
              cx="102"
              cy="100"
              rx="46"
              ry={blink ? 4 : 58}
              transform="rotate(-22 102 100)"
              fill="url(#heroEyeL)"
            />
            <ellipse
              cx="102"
              cy="100"
              rx="46"
              ry={blink ? 4 : 58}
              transform="rotate(-22 102 100)"
              fill="none"
              stroke="url(#heroDarkRim)"
              strokeWidth="1.4"
            />
          </g>

          {!blink && (
            <path
              d="M 72 78 C 80 58, 120 54, 138 66 C 126 62, 92 66, 78 82 Z"
              fill="url(#heroDarkSheen)"
              opacity="0.65"
            />
          )}

          {!blink && (
            <g ref={irisLRef} transform="translate(0, 0)">
              <circle cx="102" cy="100" r="23" fill="#1B0830" />
              <circle cx="102" cy="100" r="21.5" fill="url(#heroIris)" />
              <circle
                cx="102"
                cy="100"
                r="14.5"
                fill="none"
                stroke="rgba(221,214,254,0.32)"
                strokeWidth="1"
                strokeDasharray="3 2"
              />
              <circle cx="102" cy="100" r="9.8" fill="#05030A" />
            </g>
          )}

          {!blink && (
            <g ref={glintLRef} transform="translate(0, 0)">
              <circle cx="110" cy="92" r="7.5" fill="#FFFFFF" opacity="0.25" />
              <circle cx="110" cy="92" r="5.0" fill="#FFFFFF" opacity="0.96" />
              <circle cx="94" cy="108" r="2.2" fill="#C4B5FD" opacity="0.6" />
            </g>
          )}

          {/* Right Alabaster Eye */}
          <g filter="url(#heroEyeShadowR)">
            <ellipse
              cx="172"
              cy="100"
              rx="52"
              ry={blink ? 5 : 65}
              transform="rotate(-12 172 100)"
              fill="url(#heroEyeR)"
            />
            <ellipse
              cx="172"
              cy="100"
              rx="52"
              ry={blink ? 5 : 65}
              transform="rotate(-12 172 100)"
              fill="none"
              stroke="url(#heroLightRim)"
              strokeWidth="1.2"
            />
          </g>

          {!blink && (
            <path
              d="M 138 74 C 150 54, 198 48, 214 62 C 200 57, 160 62, 144 82 Z"
              fill="url(#heroLightSheen)"
              opacity="0.80"
            />
          )}

          {!blink && (
            <g ref={irisRRef} transform="translate(0, 0)">
              <circle cx="172" cy="100" r="26.5" fill="#1B0830" />
              <circle cx="172" cy="100" r="24.8" fill="url(#heroIris)" />
              <circle
                cx="172"
                cy="100"
                r="17"
                fill="none"
                stroke="rgba(221,214,254,0.35)"
                strokeWidth="1"
                strokeDasharray="3 2"
              />
              <circle cx="172" cy="100" r="11" fill="#05030A" />
            </g>
          )}

          {!blink && (
            <g ref={glintRRef} transform="translate(0, 0)">
              <circle cx="182" cy="91" r="8.2" fill="#FFFFFF" opacity="0.28" />
              <circle cx="182" cy="91" r="5.5" fill="#FFFFFF" opacity="0.98" />
              <circle cx="163" cy="110" r="2.5" fill="#DDD6FE" opacity="0.65" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
