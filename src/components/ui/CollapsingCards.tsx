"use client";

import React, { useState } from "react";

export type CollapsingCardItem = {
  idx: number;
  wordmark: string;
  title: string;
  description?: string;
  accent?: string;
  img?: string;
  gradient?: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
};

const DEFAULT_CARDS: CollapsingCardItem[] = [
  {
    idx: 1,
    wordmark: "Aether",
    title: "Aether — a study in warmth",
    img: "https://cdn.21st.dev/assets/mirror/c3/c3913b0cfd79b66a8999dc54e3c6f00c25441c5297700b689ac72edaede3cecf.jpg",
  },
  {
    idx: 2,
    wordmark: "Marrow",
    title: "Marrow — texture and shadow",
    img: "https://cdn.21st.dev/assets/mirror/ea/eaac24bcfcf3e603a82c1e5faa9c2e7b39be3de188c8b8c88ee12f7bad5798c5.jpg",
  },
  {
    idx: 3,
    wordmark: "Kite",
    title: "Kite — light as a whisper",
    img: "https://cdn.21st.dev/assets/mirror/e2/e2d06b1d978d17946bcae4205f21d6532e09771da76cb9003081c48bc3d467b4.jpg",
  },
  {
    idx: 4,
    wordmark: "Lume",
    title: "Lume — a slow evening",
    img: "https://cdn.21st.dev/assets/mirror/73/73997ed82ce2a70dc70ce565a82cb8f1e684c236be55a3b3249d565105f1e1f4.jpg",
  },
  {
    idx: 5,
    wordmark: "Halo",
    title: "Halo — reaching for calm",
    img: "https://cdn.21st.dev/assets/mirror/75/7581a74f70b6403aa5b42e511aa15a63bbaaea770ff936a287942c1bf868a8d0.jpg",
  },
];

const ArrowIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export interface CollapsingCardsProps {
  cards?: CollapsingCardItem[];
  activeIdx?: number;
  onActiveChange?: (idx: number) => void;
  onHoverSound?: () => void;
  onClickSound?: () => void;
  className?: string;
}

export default function CollapsingCards({
  cards = DEFAULT_CARDS,
  activeIdx: controlledActive,
  onActiveChange,
  onHoverSound,
  onClickSound,
  className = "",
}: CollapsingCardsProps) {
  const [internalActive, setInternalActive] = useState(cards[0]?.idx ?? 1);
  const activeIdx = controlledActive ?? internalActive;

  const selectCard = (idx: number, isClick = false) => {
    if (isClick) onClickSound?.();
    else if (idx !== activeIdx) onHoverSound?.();

    if (controlledActive === undefined) {
      setInternalActive(idx);
    }
    onActiveChange?.(idx);
  };

  const totalStr = String(cards.length).padStart(2, "0");

  return (
    <div className={`cc-wrapper ${className}`}>
      <style>{CSS}</style>
      <div className="cc-cards">
        {cards.map((c) => {
          const isActive = activeIdx === c.idx;
          return (
            <div
              key={c.idx}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              className={`cc-card ${isActive ? "active" : ""}`}
              onMouseEnter={() => selectCard(c.idx, false)}
              onFocus={() => selectCard(c.idx, false)}
              onClick={() => selectCard(c.idx, true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectCard(c.idx, true);
                }
              }}
            >
              <div
                className="cc-img"
                style={{
                  backgroundImage: c.img
                    ? `url('${c.img}')${c.gradient ? `, ${c.gradient}` : ""}`
                    : c.gradient,
                }}
              />
              <div className="cc-v-title">{c.wordmark}</div>
              <div className="cc-content">
                <div className="cc-idx">
                  {String(c.idx).padStart(2, "0")} / {totalStr}
                </div>
                <div className="cc-meta">
                  <div className="cc-text-group">
                    <div className="cc-title">{c.title}</div>
                    {c.description && (
                      <p className="cc-desc">{c.description}</p>
                    )}
                    {c.accent && (
                      <div className="cc-accent">↳ {c.accent}</div>
                    )}
                  </div>
                  <button
                    type="button"
                    className="cc-cta"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClickSound?.();
                      c.onCtaClick?.();
                    }}
                  >
                    <span>{c.ctaLabel ?? "Explore"}</span>
                    {ArrowIcon}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const CSS = `
.cc-wrapper {
  width: 100%;
  position: relative;
}

.cc-cards {
  display: flex;
  gap: 12px;
  width: 100%;
  height: 490px;
}

.cc-card {
  position: relative;
  flex: 0.65;
  min-width: 78px;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: flex 0.75s cubic-bezier(0.2, 1, 0.3, 1),
              box-shadow 0.5s ease;
  will-change: flex;
  background: #140c24;
  border: 1px solid rgba(124, 58, 237, 0.16);
  box-shadow: 0 12px 32px -12px rgba(18, 9, 33, 0.2);
}
.cc-card.active {
  flex: 3.1;
  box-shadow: 0 24px 56px -14px rgba(18, 9, 33, 0.32);
}
.cc-card:focus-visible {
  outline: 2px solid #7C3AED;
  outline-offset: 2px;
}

.cc-img {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.05);
  transition: transform 0.9s cubic-bezier(0.2, 1, 0.3, 1),
              filter 0.75s cubic-bezier(0.2, 1, 0.3, 1);
  filter: grayscale(35%) brightness(0.68);
}
.cc-card.active .cc-img {
  transform: scale(1);
  filter: grayscale(0%) brightness(0.88);
}

.cc-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(12, 6, 24, 0.92) 0%,
    rgba(12, 6, 24, 0.52) 42%,
    rgba(12, 6, 24, 0.16) 72%,
    rgba(12, 6, 24, 0.45) 100%
  );
  pointer-events: none;
}

.cc-content {
  position: relative;
  z-index: 2;
  height: 100%;
  padding: 24px;
  display: flex;
  flex-direction: column;
  color: #fff;
}

.cc-idx {
  font-family: var(--font-mono-tech, ui-monospace, monospace);
  font-size: 11px;
  letter-spacing: 0.16em;
  color: rgba(255, 255, 255, 0.78);
  font-weight: 500;
}

.cc-meta {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
}

.cc-text-group {
  max-width: 520px;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.35s ease 0.14s,
              transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0.14s;
  pointer-events: none;
}
.cc-card.active .cc-text-group {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.cc-title {
  font-family: var(--font-sans-display, sans-serif);
  font-size: clamp(1.25rem, 2.2vw, 1.85rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.cc-desc {
  margin: 10px 0 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.84);
}

.cc-accent {
  margin-top: 10px;
  font-family: var(--font-mono-tech, ui-monospace, monospace);
  font-size: 11px;
  color: #DDD6FE;
  letter-spacing: 0.04em;
}

.cc-v-title {
  position: absolute;
  left: 24px;
  bottom: 24px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: var(--font-sans-display, sans-serif);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.88);
  transition: opacity 0.28s ease;
  z-index: 2;
  white-space: nowrap;
}
.cc-card.active .cc-v-title {
  opacity: 0;
  pointer-events: none;
}

.cc-cta {
  all: unset;
  box-sizing: border-box;
  flex-shrink: 0;
  font-family: var(--font-mono-tech, ui-monospace, monospace);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ffffff;
  background: rgba(124, 58, 237, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.28);
  padding: 9px 15px;
  border-radius: 999px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease 0.2s,
              transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0.2s,
              background 0.25s ease;
}
.cc-cta:hover {
  background: #7C3AED;
}
.cc-card.active .cc-cta {
  opacity: 1;
  transform: translateY(0);
}
.cc-cta svg {
  width: 12px;
  height: 12px;
}

@media (max-width: 960px) {
  .cc-cards {
    flex-direction: column;
    height: 580px;
    gap: 8px;
  }
  .cc-card {
    flex: 0.7;
    min-width: 0;
    min-height: 54px;
  }
  .cc-card.active {
    flex: 3.4;
  }
  .cc-v-title {
    writing-mode: horizontal-tb;
    transform: none;
    left: 20px;
    bottom: 16px;
  }
  .cc-content {
    padding: 18px;
  }
  .cc-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .cc-desc {
    font-size: 12.5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cc-card,
  .cc-img,
  .cc-text-group,
  .cc-cta,
  .cc-v-title {
    transition-duration: 0.15s !important;
  }
}
`;
