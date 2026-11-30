'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperience } from '@/context/ExperienceContext';
import { soundEngine } from '@/lib/audio';
import { siteConfig } from '@/lib/config';

/**
 * Interactive NO FOUND® Optical Sentinel Emblem:
 * - Hyper-realistic 3D volumetric lenses (Smoked Obsidian Left Eye & Polished Alabaster Right Eye)
 * - Radiant royal-purple irises with deep limbal rings and concentric collarette details
 * - Authentic corneal specular catchlights anchored to virtual keylight for lifelike gaze parallax
 * - Smooth physics-damped cursor tracking, subtle organic micro-breathing, and lifelike blinks
 * - Tactile contact occlusion shadow cast by the right eye onto the left eye
 * - Clean presentation floating freely on ambient lilac backdrop (NO background lines or noise)
 */
function KineticSentinelEmblem({
  pointer,
  enterHover,
  reducedMotion,
}: {
  pointer: { x: number; y: number };
  enterHover: boolean;
  reducedMotion: boolean;
}) {
  const [blink, setBlink] = useState(false);
  const [smooth, setSmooth] = useState({ x: 0, y: 0 });
  const [breath, setBreath] = useState(0);

  // Lifelike blink every ~4.6 seconds
  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 160);
    }, 4600);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // Fluid physics-damped gaze tracking & subtle organic micro-breathing
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    let currX = pointer.x;
    let currY = pointer.y;
    let t = 0;

    const tick = () => {
      currX += (pointer.x - currX) * 0.14;
      currY += (pointer.y - currY) * 0.14;
      t += 0.032;
      setSmooth({ x: currX, y: currY });
      setBreath(Math.sin(t) * 1.4);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [pointer, reducedMotion]);

  const activePos = reducedMotion ? pointer : smooth;

  // Parallax calculations:
  // - Eye spheres tilt and drift gently with cursor
  const orbX = activePos.x * 4.0;
  const orbY = activePos.y * 3.0 + (reducedMotion ? 0 : breath);

  // - Irises and pupils travel deeper inside the anterior chamber
  const irisX = activePos.x * 12.0;
  const irisY = activePos.y * 9.0;

  // - Specular corneal catchlights stay anchored to the virtual keylight
  const glintX = activePos.x * 2.2;
  const glintY = activePos.y * 1.8;

  return (
    <div className="w-full h-auto pointer-events-none select-none">
      <svg
        viewBox="0 0 280 200"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Ethereal Atmospheric Ground Shadow beneath eyes */}
          <radialGradient id="nfAtmosphericAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={enterHover ? '#860107' : '#7C3AED'} stopOpacity="0.18" />
            <stop offset="55%" stopColor="#C4B5FD" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#EBE6F5" stopOpacity="0" />
          </radialGradient>

          {/* Ambient Ground Shadow under Left Eye */}
          <filter id="nfDarkEyeShadow" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#3B1768" floodOpacity="0.22" />
          </filter>

          {/* Contact Occlusion Shadow Cast by Right Eye onto Left Eye */}
          <filter id="nfRightEyeContactShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="-8" dy="6" stdDeviation="7" floodColor="#0C081A" floodOpacity="0.44" />
          </filter>

          {/* Left Eyeball Volumetric Sphere (Smoked Obsidian / Black Onyx) */}
          <radialGradient id="nfLeftEyeVolumetric" cx="34%" cy="28%" r="72%" fx="26%" fy="20%">
            <stop offset="0%" stopColor="#2A2140" />
            <stop offset="28%" stopColor="#1B152B" />
            <stop offset="65%" stopColor="#0E0B19" />
            <stop offset="90%" stopColor="#06050C" />
            <stop offset="100%" stopColor="#1F1535" />
          </radialGradient>

          {/* Left Eye Glass Specular Crescent (Glossy Reflection Sheen) */}
          <linearGradient id="nfDarkGlassSheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#C4B5FD" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>

          {/* Left Eye Rim Bevel Edge */}
          <linearGradient id="nfDarkLensRim" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.45" />
            <stop offset="100%" stopColor={enterHover ? '#860107' : '#6D28D9'} stopOpacity="0.65" />
          </linearGradient>

          {/* Right Eyeball Volumetric Sphere (Ceramic Alabaster / Opalescent Pearl) */}
          <radialGradient id="nfRightEyeVolumetric" cx="34%" cy="28%" r="72%" fx="26%" fy="20%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FAF8FF" />
            <stop offset="68%" stopColor="#ECE4FA" />
            <stop offset="88%" stopColor="#DDD2F4" />
            <stop offset="100%" stopColor="#C6B5EC" />
          </radialGradient>

          {/* Right Eye Glass Specular Crescent */}
          <linearGradient id="nfLightGlassSheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Right Eye Rim Bevel Edge */}
          <linearGradient id="nfLightLensRim" x1="120" y1="30" x2="240" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.6" />
            <stop offset="100%" stopColor={enterHover ? '#860107' : '#8B5CF6'} stopOpacity="0.4" />
          </linearGradient>

          {/* Heartbeat pulse animation keyframes */}
          <style>{`
            @keyframes nfHeartbeat {
              0%, 100% { transform: scale(1); }
              18% { transform: scale(1.22); }
              32% { transform: scale(0.96); }
              48% { transform: scale(1.16); }
            }
            .animate-heartbeat {
              animation: nfHeartbeat 0.85s ease-in-out infinite;
              transform-origin: 0px 0px;
            }
          `}</style>

          {/* 3D Volumetric Heart Gradient for Love / Excitement Eye State */}
          <radialGradient id="nfHeartGrad" cx="32%" cy="26%" r="72%">
            <stop offset="0%" stopColor="#FFF1F2" />
            <stop offset="20%" stopColor="#FF4D6D" />
            <stop offset="55%" stopColor="#FF0033" />
            <stop offset="85%" stopColor="#D90429" />
            <stop offset="100%" stopColor="#800016" />
          </radialGradient>

          {/* Ethereal Heart Radiance Glow Filter */}
          <filter id="nfHeartGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#FF0033" floodOpacity="0.8" />
          </filter>

          {/* Radiant Iris Gradient (Deep Obsidian Violet on hover for high-contrast heart eyes) */}
          <radialGradient id="nfIrisRadiant" cx="38%" cy="36%" r="62%">
            <stop offset="0%" stopColor={enterHover ? '#2E1065' : '#DDD6FE'} />
            <stop offset="28%" stopColor={enterHover ? '#1E0B38' : '#A855F7'} />
            <stop offset="70%" stopColor={enterHover ? '#150628' : '#7C3AED'} />
            <stop offset="90%" stopColor={enterHover ? '#0D031A' : '#4C1D95'} />
            <stop offset="100%" stopColor="#080210" />
          </radialGradient>
        </defs>

        {/* Ambient atmospheric ground aura */}
        <circle cx="140" cy="100" r="92" fill="url(#nfAtmosphericAura)" />

        {/* Main 3D Optical Eye Cluster with smooth cursor parallax */}
        <g
          transform={`translate(${orbX}, ${orbY})`}
          className="transition-transform duration-100 ease-out"
        >
          {/* ==============================================================
              LEFT OPTICAL LENS — SMOKED OBSIDIAN / ONYX VOLUMETRIC SPHERE
              ============================================================== */}
          <g filter="url(#nfDarkEyeShadow)">
            {/* Convex Base Sphere */}
            <ellipse
              cx="102"
              cy="100"
              rx="46"
              ry={blink ? 4 : 58}
              transform="rotate(-22 102 100)"
              fill="url(#nfLeftEyeVolumetric)"
            />
            {/* Anti-reflective Bevel Edge */}
            <ellipse
              cx="102"
              cy="100"
              rx="46"
              ry={blink ? 4 : 58}
              transform="rotate(-22 102 100)"
              fill="none"
              stroke="url(#nfDarkLensRim)"
              strokeWidth="1.4"
            />
          </g>

          {/* Glossy Upper Specular Crescent (Glass Reflex Sheen) */}
          {!blink && (
            <path
              d="M 72 78 C 80 58, 120 54, 138 66 C 126 62, 92 66, 78 82 Z"
              fill="url(#nfDarkGlassSheen)"
              opacity="0.65"
            />
          )}

          {/* Left Iris & Pupil Assembly */}
          {!blink && (
            <g transform={`translate(${irisX}, ${irisY})`}>
              {/* Deep Limbal Ring */}
              <circle cx="102" cy="100" r="23" fill="#1B0830" />
              {/* Radiant Royal Purple Iris */}
              <circle cx="102" cy="100" r="21.5" fill="url(#nfIrisRadiant)" />
              {/* Collarette detail */}
              <circle
                cx="102"
                cy="100"
                r="14.5"
                fill="none"
                stroke="rgba(221,214,254,0.32)"
                strokeWidth="1"
                strokeDasharray="3 2"
              />
              {/* Pitch-Black Aperture (Pupil) in normal state */}
              <circle
                cx="102"
                cy="100"
                r={enterHover ? 0 : 9.8}
                fill="#05030A"
                className="transition-all duration-200"
                style={{ opacity: enterHover ? 0 : 1 }}
              />

              {/* Radiant Pulsing Heart Eyes on Enter Hover */}
              <g
                transform={`translate(102, 100) scale(${enterHover ? 1.4 : 0.001})`}
                className="transition-all duration-250 ease-out"
                style={{ opacity: enterHover ? 1 : 0 }}
              >
                <g className={enterHover && !reducedMotion ? 'animate-heartbeat' : ''}>
                  <path
                    d="M 0 -4.75 C -2.2 -11.75, -11.5 -11.75, -11.5 -3.75 C -11.5 3.25, -1 7.75, 0 11.75 C 1 7.75, 11.5 3.25, 11.5 -3.75 C 11.5 -11.75, 2.2 -11.75, 0 -4.75 Z"
                    fill="url(#nfHeartGrad)"
                    stroke="#FFE4E6"
                    strokeWidth="0.8"
                    strokeOpacity="0.75"
                    filter="url(#nfHeartGlow)"
                  />
                  {/* Specular curved highlight on top-left lobe */}
                  <ellipse
                    cx="-4.6"
                    cy="-6"
                    rx="2.5"
                    ry="1.4"
                    transform="rotate(-28 -4.6 -6)"
                    fill="#FFFFFF"
                    opacity="0.9"
                  />
                </g>
              </g>
            </g>
          )}

          {/* Left Corneal Specular Catchlights (Anchored to Keylight for true 3D Gaze Realism) */}
          {!blink && (
            <g transform={`translate(${glintX}, ${glintY})`}>
              {/* Primary Key Catchlight (2 o'clock specular) */}
              <circle cx="110" cy="92" r="7.5" fill="#FFFFFF" opacity="0.25" />
              <circle cx="110" cy="92" r="5.0" fill="#FFFFFF" opacity="0.96" />
              {/* Secondary Fill Catchlight (4 o'clock) */}
              <circle cx="94" cy="108" r="2.2" fill="#C4B5FD" opacity="0.6" />
            </g>
          )}

          {/* ==============================================================
              RIGHT OPTICAL LENS — ALABASTER PEARL / CERAMIC VOLUMETRIC SPHERE
              ============================================================== */}
          <g filter="url(#nfRightEyeContactShadow)">
            {/* Convex Base Sphere */}
            <ellipse
              cx="172"
              cy="100"
              rx="52"
              ry={blink ? 5 : 65}
              transform="rotate(-12 172 100)"
              fill="url(#nfRightEyeVolumetric)"
            />
            {/* High-end Bevel Edge */}
            <ellipse
              cx="172"
              cy="100"
              rx="52"
              ry={blink ? 5 : 65}
              transform="rotate(-12 172 100)"
              fill="none"
              stroke="url(#nfLightLensRim)"
              strokeWidth="1.2"
            />
          </g>

          {/* Glossy Upper Specular Crescent (Glass Reflex Sheen) */}
          {!blink && (
            <path
              d="M 138 74 C 150 54, 198 48, 214 62 C 200 57, 160 62, 144 82 Z"
              fill="url(#nfLightGlassSheen)"
              opacity="0.80"
            />
          )}

          {/* Right Iris & Pupil Assembly */}
          {!blink && (
            <g transform={`translate(${irisX * 1.06}, ${irisY * 1.06})`}>
              {/* Deep Limbal Ring */}
              <circle cx="172" cy="100" r="26.5" fill="#1B0830" />
              {/* Radiant Royal Purple Iris */}
              <circle cx="172" cy="100" r="24.8" fill="url(#nfIrisRadiant)" />
              {/* Collarette detail */}
              <circle
                cx="172"
                cy="100"
                r="16.5"
                fill="none"
                stroke="rgba(221,214,254,0.35)"
                strokeWidth="1.1"
                strokeDasharray="3 2"
              />
              {/* Pitch-Black Aperture (Pupil) in normal state */}
              <circle
                cx="172"
                cy="100"
                r={enterHover ? 0 : 10.8}
                fill="#05030A"
                className="transition-all duration-200"
                style={{ opacity: enterHover ? 0 : 1 }}
              />

              {/* Radiant Pulsing Heart Eyes on Enter Hover */}
              <g
                transform={`translate(172, 100) scale(${enterHover ? 1.6 : 0.001})`}
                className="transition-all duration-250 ease-out"
                style={{ opacity: enterHover ? 1 : 0 }}
              >
                <g className={enterHover && !reducedMotion ? 'animate-heartbeat' : ''}>
                  <path
                    d="M 0 -4.75 C -2.2 -11.75, -11.5 -11.75, -11.5 -3.75 C -11.5 3.25, -1 7.75, 0 11.75 C 1 7.75, 11.5 3.25, 11.5 -3.75 C 11.5 -11.75, 2.2 -11.75, 0 -4.75 Z"
                    fill="url(#nfHeartGrad)"
                    stroke="#FFE4E6"
                    strokeWidth="0.8"
                    strokeOpacity="0.75"
                    filter="url(#nfHeartGlow)"
                  />
                  {/* Specular curved highlight on top-left lobe */}
                  <ellipse
                    cx="-4.6"
                    cy="-6"
                    rx="2.5"
                    ry="1.4"
                    transform="rotate(-28 -4.6 -6)"
                    fill="#FFFFFF"
                    opacity="0.9"
                  />
                </g>
              </g>
            </g>
          )}

          {/* Right Corneal Specular Catchlights */}
          {!blink && (
            <g transform={`translate(${glintX * 1.05}, ${glintY * 1.05})`}>
              {/* Primary Key Catchlight (2 o'clock specular) */}
              <circle cx="182" cy="91" r="8.2" fill="#FFFFFF" opacity="0.30" />
              <circle cx="182" cy="91" r="5.4" fill="#FFFFFF" opacity="0.98" />
              {/* Secondary Fill Catchlight (4 o'clock) */}
              <circle cx="163" cy="109" r="2.6" fill="#DDD6FE" opacity="0.65" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

/**
 * Direct NO FOUND® Entry Experience:
 * - Immediately displays the clean luxury light Sentinel eyes screen (NO splash preloader delay)
 * - Exact typography & layout matching approved visual identity:
 *   "NO FOUND®"
 *   "An AI-first innovation company building intelligent technology, digital experiences and what's next."
 *   "[ Enter ↘ ]"
 * - Secondary "Enter without audio" accessibility entry
 * - Smooth studio fade into dark NO FOUND website upon entrance
 */
export function IntroExperience() {
  const {
    entered,
    startEntering,
    enterExperience,
    reducedMotion,
    setCursorMode,
  } = useExperience();

  const [exiting, setExiting] = useState(false);
  const [enterHover, setEnterHover] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const pointerRaf = useRef(0);

  useEffect(() => {
    return () => {
      if (pointerRaf.current) window.cancelAnimationFrame(pointerRaf.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    if (!pointerRaf.current) {
      pointerRaf.current = window.requestAnimationFrame(() => {
        setPointer({ x: nx, y: ny });
        pointerRaf.current = 0;
      });
    }
  };

  const triggerEntry = (withAudio: boolean) => {
    if (exiting) return;
    startEntering();
    setExiting(true);
    setCursorMode('default');
    const delay = reducedMotion ? 80 : 750;
    window.setTimeout(() => {
      enterExperience(withAudio);
    }, delay);
  };

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          key="nf-intro-overlay"
          onPointerMove={handlePointerMove}
          initial={{ opacity: 1 }}
          animate={{
            opacity: exiting ? 0 : 1,
            scale: exiting ? 1.03 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.75,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="fixed inset-0 z-100 flex items-center justify-center overflow-hidden bg-[#ECE8F6] text-[#140E22] select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Enter NO FOUND website"
        >
          {/* Soft ambient luxury background with gentle radial vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#ECE8F6] bg-[radial-gradient(ellipse_at_50%_44%,#F5F2FA_0%,#EAE3F4_60%,#DDD2ED_100%)]"
          />

          {/* Centered Presentation Lockup */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg mx-auto">
            {/* Interactive 3D Kinetic Sentinel Eyes */}
            <div className="w-56 sm:w-64 md:w-72 mb-6 sm:mb-7 pointer-events-none">
              <KineticSentinelEmblem
                pointer={pointer}
                enterHover={enterHover}
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Brand Wordmark Header: NO FOUND® */}
            <h1 className="font-sans-display text-[1.75rem] sm:text-[2.1rem] font-bold tracking-[0.03em] text-[#140E22] mb-3 select-none flex items-center justify-center">
              <span>{siteConfig.shortName}</span>
              <span
                className="text-[0.55em] font-bold text-[#140E22] tracking-normal -translate-y-2 ml-0.5"
                aria-label="Registered Trademark"
              >
                ®
              </span>
            </h1>

            {/* Subtitle Statement */}
            <p className="text-[0.96rem] sm:text-[1.06rem] leading-[1.42] text-[#382F4D] max-w-[420px] mb-8 font-normal tracking-[-0.008em] select-none">
              An AI-first innovation company building intelligent technology, digital experiences and what&apos;s next.
            </p>

            {/* Primary Enter CTA Pill Button: Enter ↘ */}
            <button
              type="button"
              onClick={() => triggerEntry(true)}
              onMouseEnter={() => {
                setEnterHover(true);
                setCursorMode('hide');
                soundEngine.playHeartbeat();
              }}
              onPointerEnter={() => {
                setEnterHover(true);
                soundEngine.playHeartbeat();
              }}
              onMouseLeave={() => {
                setEnterHover(false);
                setCursorMode('default');
              }}
              onPointerLeave={() => {
                setEnterHover(false);
                setCursorMode('default');
              }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 bg-[#0F0C1B] hover:bg-[#1A142E] text-white text-[0.98rem] font-medium tracking-tight shadow-[0_12px_28px_-6px_rgba(15,12,27,0.35)] hover:shadow-[0_16px_36px_-6px_rgba(124,58,237,0.35)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7C3AED]"
            >
              <span className="font-sans-display font-medium">Enter</span>
              <span
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              >
                ↘
              </span>
            </button>

            {/* Secondary Option: Enter without audio */}
            <button
              type="button"
              onClick={() => triggerEntry(false)}
              disabled={exiting}
              onMouseEnter={() => {
                setCursorMode('hide');
                soundEngine.playHover();
              }}
              onMouseLeave={() => setCursorMode('default')}
              className="mt-6 text-[0.72rem] uppercase tracking-[0.14em] font-mono-tech text-[#5E5279] hover:text-[#140E22] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
            >
              Enter without audio
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
