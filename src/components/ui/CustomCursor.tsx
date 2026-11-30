'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useExperience } from '@/context/ExperienceContext';

function subscribeCoarse(cb: () => void) {
  const mq = window.matchMedia('(pointer: coarse)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function getCoarseSnapshot(): boolean {
  return window.matchMedia('(pointer: coarse)').matches;
}

function getCoarseServerSnapshot(): boolean {
  return true;
}

export function CustomCursor() {
  const { cursorMode, holdProgress, reducedMotion } = useExperience();
  const isTouch = useSyncExternalStore(
    subscribeCoarse,
    getCoarseSnapshot,
    getCoarseServerSnapshot
  );

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch || reducedMotion) return;

    let rafId = 0;
    let isMoving = false;

    const render = () => {
      const dx = target.current.x - pos.current.x;
      const dy = target.current.y - pos.current.y;
      pos.current.x += dx * 0.72;
      pos.current.y += dy * 0.72;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(render);
      } else {
        isMoving = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!visible) setVisible(true);
      if (!isMoving) {
        isMoving = true;
        rafId = window.requestAnimationFrame(render);
      }
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isTouch, reducedMotion, visible]);

  if (isTouch || reducedMotion || !visible || cursorMode === 'hide' || cursorMode === 'default') {
    return null;
  }

  const labelMap: Record<string, string> = {
    drag: 'DRAG',
    hold: 'HOLD',
    view: 'VIEW ↘',
    explore: 'EXPLORE',
  };
  const label = labelMap[cursorMode] ?? '';
  const isPill = Boolean(label);
  const isPointer = cursorMode === 'pointer';

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - holdProgress);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-110 -translate-x-1/2 -translate-y-1/2 will-change-transform hidden md:block"
    >
      <div
        className={`relative flex items-center justify-center transition-all duration-300 ease-out ${
          isPill
            ? 'px-3.5 py-1.5 rounded-full bg-(--accent-primary) text-white shadow-[0_0_24px_rgba(139,92,246,0.55)] scale-100'
            : isPointer
            ? 'w-11 h-11 rounded-full border border-(--accent-neon) bg-(--accent-primary)/15 backdrop-blur-xs scale-105'
            : 'w-8 h-8 rounded-full border border-(--text-primary)/40 bg-transparent'
        }`}
      >
        {holdProgress > 0.02 && (
          <svg
            className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] -rotate-90"
            viewBox="0 0 52 52"
          >
            <circle
              cx="26"
              cy="26"
              r={radius}
              fill="none"
              stroke="rgba(196,181,253,0.22)"
              strokeWidth="2"
            />
            <circle
              cx="26"
              cy="26"
              r={radius}
              fill="none"
              stroke="#A855F7"
              strokeWidth="2.5"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
        )}

        {isPill ? (
          <span className="font-mono-tech text-[10px] tracking-[0.16em] font-medium whitespace-nowrap">
            {label}
          </span>
        ) : (
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              isPointer ? 'bg-(--accent-neon)' : 'bg-(--text-primary)/80'
            }`}
          />
        )}
      </div>
    </div>
  );
}
