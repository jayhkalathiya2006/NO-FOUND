'use client';

import React from 'react';
import type { ProjectItem } from '@/data/projects';

/**
 * High-fidelity, domain-authentic application interfaces and realistic browser/device mockups.
 * Represents genuine shipped digital products with authentic UI architecture and zero fake stock gimmicks.
 */
export function ProjectPreviewCanvas({
  mode,
}: {
  mode: ProjectItem['visualMode'];
  compact?: boolean;
}) {
  // 1. BuilderCRM — Construction & Property Operations Platform
  if (mode === 'buildercrm') {
    return (
      <div className="relative w-full h-full bg-[#0D0B14] flex flex-col text-white font-sans overflow-hidden select-none">
        {/* macOS Dark Window Chrome */}
        <div className="h-9 px-4 bg-[#14101F] border-b border-white/8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#0A0810] border border-white/6 font-mono-tech text-[10px] text-white/60">
            <span className="text-[#10B981]">●</span>
            <span>app.buildercrm.io/developments/horizon-north</span>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-[10px] text-white/40">
            <span>LIVE SYNC</span>
          </div>
        </div>

        {/* Application Layout: Sidebar + Dashboard Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Mini Sidebar */}
          <div className="w-28 sm:w-36 bg-[#0A0812] border-r border-white/6 p-3 flex flex-col justify-between shrink-0 hidden xs:flex">
            <div className="space-y-3">
              <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A78BFA]">
                PROJECT SUITE
              </div>
              <div className="space-y-1 text-xs">
                <div className="px-2 py-1 rounded bg-white/8 text-white font-medium">Pipeline</div>
                <div className="px-2 py-1 text-white/50 hover:text-white">Milestones</div>
                <div className="px-2 py-1 text-white/50 hover:text-white">Subcontractors</div>
                <div className="px-2 py-1 text-white/50 hover:text-white">Escrow Docs</div>
              </div>
            </div>
            <div className="pt-2 border-t border-white/6 font-mono-tech text-[9px] text-white/40">
              BUILDERCRM v2.4
            </div>
          </div>

          {/* Main Operational Kanban Workspace */}
          <div className="flex-1 p-3.5 sm:p-5 flex flex-col justify-between overflow-hidden bg-[#0F0C18]">
            {/* Top Bar with Project Status */}
            <div className="flex items-center justify-between pb-3 border-b border-white/6">
              <div>
                <h4 className="text-xs sm:text-sm font-semibold tracking-tight text-white">
                  Horizon Tower North // Phase 3
                </h4>
                <p className="text-[10px] text-white/50">148 Units Allocated · 94.2% Structural Signoff</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono-tech text-emerald-400">
                  ON SCHEDULE
                </span>
              </div>
            </div>

            {/* Kanban Columns */}
            <div className="grid grid-cols-3 gap-2.5 my-auto py-2">
              <div className="rounded-lg border border-white/6 bg-[#161224] p-2.5 space-y-2">
                <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/60">
                  <span>FOUNDATION</span>
                  <span className="text-emerald-400">100%</span>
                </div>
                <div className="p-2 rounded bg-[#0D0A16] border border-white/4 text-[10px] text-white/85">
                  <div className="font-medium">Deep Piling Signoff</div>
                  <div className="text-[8.5px] text-white/40 mt-0.5">Civil Spec Verified</div>
                </div>
              </div>

              <div className="rounded-lg border border-white/6 bg-[#161224] p-2.5 space-y-2">
                <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/60">
                  <span>STRUCTURE</span>
                  <span className="text-[#A78BFA]">IN PROGRESS</span>
                </div>
                <div className="p-2 rounded bg-[#0D0A16] border border-white/4 text-[10px] text-white/85">
                  <div className="font-medium">Core Pour L24–L28</div>
                  <div className="text-[8.5px] text-white/40 mt-0.5">Concrete Cure 98%</div>
                </div>
              </div>

              <div className="rounded-lg border border-white/6 bg-[#161224] p-2.5 space-y-2">
                <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/60">
                  <span>FACADE &amp; MEP</span>
                  <span className="text-white/40">QUEUED</span>
                </div>
                <div className="p-2 rounded bg-[#0D0A16] border border-white/4 text-[10px] text-white/85">
                  <div className="font-medium">Curtain Wall Glazing</div>
                  <div className="text-[8.5px] text-white/40 mt-0.5">Staging on Site</div>
                </div>
              </div>
            </div>

            {/* Footnote Bar */}
            <div className="flex items-center justify-between pt-2 border-t border-white/6 font-mono-tech text-[9.5px] text-white/40">
              <span>SQL PIPELINE · ROLE PERMISSIONS</span>
              <span className="text-[#A78BFA]">ENTERPRISE ARCHITECTURE</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Studio Pic — AI Photo Generation & Creative Visual Studio
  if (mode === 'studio-pic') {
    return (
      <div className="relative w-full h-full bg-[#0B0912] flex flex-col text-white font-sans overflow-hidden select-none">
        {/* macOS Window Chrome */}
        <div className="h-9 px-4 bg-[#13101E] border-b border-white/8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#08070E] border border-white/6 font-mono-tech text-[10px] text-white/60">
            <span>studiopic.ai/workspace/editorial-diffusion</span>
          </div>
          <div className="font-mono-tech text-[10px] text-[#A78BFA]">
            GPU 14.2ms / PASS
          </div>
        </div>

        {/* Studio Viewport & Controls */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Visual Viewport */}
          <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between bg-[radial-gradient(ellipse_at_center,#1D1730_0%,#0B0912_100%)]">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md bg-black/50 border border-white/10 font-mono-tech text-[9.5px] text-white/70">
                CANVAS // 4096 × 2304 · ACEScg
              </span>
              <span className="px-2 py-0.5 rounded bg-[#7C3AED]/20 border border-[#7C3AED]/40 font-mono-tech text-[9px] text-[#DDD6FE]">
                PHOTOREAL DIFFUSE
              </span>
            </div>

            {/* Architectural Studio Mock Visual Frame */}
            <div className="my-auto mx-auto w-full max-w-sm rounded-xl border border-white/10 bg-black/60 p-3.5 space-y-3 backdrop-blur-xs">
              <div className="flex items-center justify-between text-xs font-mono-tech text-white/75">
                <span>LIGHTING: SOFTBOX 5600K</span>
                <span className="text-[#A78BFA]">CFG 6.5</span>
              </div>
              <div className="h-18 rounded-lg bg-linear-to-r from-[#1E1435] via-[#2F1D54] to-[#160D26] border border-white/8 flex items-center justify-center">
                <div className="text-center">
                  <span className="block font-serif-display italic text-lg text-white">Editorial Autumn Silhouette</span>
                  <span className="font-mono-tech text-[9px] text-white/40 uppercase tracking-widest">Diffusion Step 40/40 Complete</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/50">
                <span>LoRA WEIGHT: 0.82</span>
                <span className="text-emerald-400">DIFFUSE PASS OK</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] font-mono-tech text-white/40 border-t border-white/6 pt-2">
              <span>LATENT DIFFUSION QUEUE</span>
              <span>PYTORCH · FASTAPI · WEBGL EXPORT</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Umbrella — Expressive Community & Social Platform
  if (mode === 'umbrella') {
    return (
      <div className="relative w-full h-full bg-[#0C0A15] flex items-center justify-center p-3 sm:p-5 overflow-hidden select-none">
        {/* Realistic Mobile Device Frame */}
        <div className="w-full max-w-72 rounded-[2rem] border-2 border-white/12 bg-[#08070D] p-3 shadow-2xl relative flex flex-col justify-between">
          {/* Dynamic Island Header */}
          <div className="flex items-center justify-between px-2 pt-1 pb-2">
            <span className="font-mono-tech text-[9px] text-white/60">9:41</span>
            <div className="w-16 h-3 rounded-full bg-black border border-white/10" />
            <span className="font-mono-tech text-[9px] text-[#A78BFA]">5G</span>
          </div>

          {/* Social Space Card */}
          <div className="space-y-2.5 my-2">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/8 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-linear-to-tr from-[#7C3AED] to-[#DDD6FE] flex items-center justify-center font-bold text-[9px]">
                    U
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-white">Design Systems Space</div>
                    <div className="text-[9px] text-white/40">2,840 creators live</div>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <div className="h-10 rounded-xl bg-black/40 border border-white/6 p-2 flex items-center justify-between">
                <div className="flex items-center gap-1 h-4">
                  <span className="w-0.5 h-3 bg-[#A78BFA] rounded-full animate-pulse" />
                  <span className="w-0.5 h-4 bg-[#7C3AED] rounded-full animate-pulse" />
                  <span className="w-0.5 h-2 bg-[#DDD6FE] rounded-full animate-pulse" />
                  <span className="w-0.5 h-3.5 bg-[#A78BFA] rounded-full animate-pulse" />
                </div>
                <span className="font-mono-tech text-[9px] text-white/60">SPATIAL AUDIO // LIVE</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-white/4 border border-white/6 flex items-center justify-between text-[10px]">
              <span className="text-white/80">Thread: Fluid Gestures on Web</span>
              <span className="text-[#A78BFA] font-mono-tech text-[9px]">48 replies</span>
            </div>
          </div>

          {/* Mobile Bottom Navigation Bar */}
          <div className="flex items-center justify-around pt-2 border-t border-white/6 text-[9px] font-mono-tech text-white/50">
            <span className="text-white font-semibold">FEED</span>
            <span>SPACES</span>
            <span>ROOMS</span>
            <span>PROFILE</span>
          </div>
        </div>
      </div>
    );
  }

  // 4. Sudoku Matrix — Algorithmic Logic & Spatial Web Experience
  if (mode === 'sudoku') {
    const gridSample = [
      [5, 3, '', '', 7, '', '', '', ''],
      [6, '', '', 1, 9, 5, '', '', ''],
      ['', 9, 8, '', '', '', '', 6, ''],
    ];

    return (
      <div className="relative w-full h-full bg-[#0A0912] flex flex-col text-white font-sans overflow-hidden select-none">
        {/* Terminal Chrome */}
        <div className="h-9 px-4 bg-[#120F1F] border-b border-white/8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
          </div>
          <div className="font-mono-tech text-[10px] text-white/60">
            wasm://sudokumatrix.dev/exact-cover-dlx
          </div>
          <div className="font-mono-tech text-[10px] text-emerald-400">
            LATENCY: 0.12ms
          </div>
        </div>

        {/* Matrix Visualization Content */}
        <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between bg-[#0F0C1A]">
          <div className="flex items-center justify-between border-b border-white/6 pb-2.5">
            <div>
              <span className="font-mono-tech text-[10px] text-[#A78BFA]">ALGORITHMIC CORE</span>
              <h4 className="text-xs sm:text-sm font-medium">Exact Cover via Dancing Links (DLX)</h4>
            </div>
            <span className="px-2 py-0.5 rounded bg-white/6 border border-white/10 font-mono-tech text-[9px] text-white/70">
              WASM COMPILED
            </span>
          </div>

          {/* Matrix Sample Cells */}
          <div className="my-auto py-2 flex flex-col items-center">
            <div className="grid grid-cols-9 gap-1 p-2 rounded-xl bg-black/60 border border-white/10 max-w-sm w-full">
              {gridSample.flat().map((val, idx) => (
                <div
                  key={idx}
                  className={`h-7 sm:h-8 rounded flex items-center justify-center font-mono-tech text-xs sm:text-sm ${
                    val !== ''
                      ? 'bg-white/12 text-white font-bold'
                      : 'bg-white/4 text-white/20'
                  } ${idx === 4 ? 'ring-1 ring-[#7C3AED] bg-[#7C3AED]/30 text-white' : ''}`}
                >
                  {val || '·'}
                </div>
              ))}
            </div>
            <div className="mt-2 font-mono-tech text-[9.5px] text-white/50">
              BRANCHING FACTOR: 1.04 · DETERMINISTIC SEARCH TREE
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/6 pt-2 font-mono-tech text-[9.5px] text-white/40">
            <span>RUST COMPILED TO WEBASSEMBLY</span>
            <span>ZERO MEMORY LEAKS</span>
          </div>
        </div>
      </div>
    );
  }

  // 5. Atelier Draping — Real-Time Fabric Simulation & Fashion 3D
  if (mode === 'fashion-draping') {
    return (
      <div className="relative w-full h-full bg-[#0B0813] flex flex-col text-white font-sans overflow-hidden select-none">
        {/* 3D CAD Studio Chrome */}
        <div className="h-9 px-4 bg-[#140F24] border-b border-white/8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
          </div>
          <div className="font-mono-tech text-[10px] text-white/60">
            atelier-cad.io/sim/couture-silks-v4
          </div>
          <div className="font-mono-tech text-[10px] text-[#A78BFA]">
            WebGPU COMPUTE PASS
          </div>
        </div>

        {/* CAD Studio Interface */}
        <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between bg-[radial-gradient(circle_at_50%_50%,#1B1233_0%,#0B0813_90%)]">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-mono-tech text-[9.5px] text-[#A78BFA]">TOPOLOGY ENGINE</span>
              <h4 className="text-xs sm:text-sm font-medium">Mass-Spring Fabric Physics</h4>
            </div>
            <div className="flex items-center gap-1.5 font-mono-tech text-[9px]">
              <span className="px-2 py-0.5 rounded bg-white/8 border border-white/10 text-white">SILK TWILL</span>
              <span className="px-2 py-0.5 rounded bg-[#7C3AED]/25 border border-[#7C3AED]/40 text-[#DDD6FE]">60 FPS</span>
            </div>
          </div>

          {/* 3D Wireframe Simulation Diagram */}
          <div className="my-auto mx-auto w-full max-w-xs rounded-xl border border-white/10 bg-black/50 p-4 space-y-2.5 backdrop-blur-xs">
            <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/60">
              <span>TENSILE STIFFNESS</span>
              <span className="text-[#DDD6FE]">42.5 N/m</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="w-3/4 h-full bg-linear-to-r from-[#7C3AED] to-[#DDD6FE]" />
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/60 pt-1">
              <span>SHEAR DAMPING</span>
              <span className="text-[#DDD6FE]">0.08 s⁻¹</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="w-1/2 h-full bg-linear-to-r from-[#7C3AED] to-[#860107]" />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/6 pt-2 font-mono-tech text-[9.5px] text-white/40">
            <span>CUSTOM COMPUTE SHADERS</span>
            <span>COLLISION MESH RESOLUTION: 128k</span>
          </div>
        </div>
      </div>
    );
  }

  // 6. Courier AI (food-delivery) — Autonomous Dispatch & Logistics Engine
  return (
    <div className="relative w-full h-full bg-[#090812] flex flex-col text-white font-sans overflow-hidden select-none">
      {/* Fleet Dispatch Chrome */}
      <div className="h-9 px-4 bg-[#110E1F] border-b border-white/8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
        </div>
        <div className="font-mono-tech text-[10px] text-white/60">
          dispatch.courier.ai/fleet/central-london
        </div>
        <div className="font-mono-tech text-[10px] text-emerald-400">
          1,480 DROPS ACTIVE
        </div>
      </div>

      {/* Logistics Dispatch HUD */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between bg-[#0E0B1A]">
        <div className="flex items-center justify-between border-b border-white/6 pb-2.5">
          <div>
            <span className="font-mono-tech text-[9.5px] text-[#A78BFA]">LOGISTICS ENGINE</span>
            <h4 className="text-xs sm:text-sm font-medium">Real-Time Autonomous Dispatch &amp; Route Telemetry</h4>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-mono-tech text-emerald-400">
            DISPATCH OPTIMAL
          </span>
        </div>

        {/* Route Graph Nodes */}
        <div className="grid grid-cols-3 gap-2 my-auto py-2">
          <div className="rounded-lg border border-white/8 bg-[#151126] p-2.5 space-y-1">
            <span className="font-mono-tech text-[8.5px] text-white/50 uppercase">Order Routing</span>
            <div className="text-xs font-semibold text-white">Dynamic Batch</div>
            <div className="font-mono-tech text-[9px] text-[#A78BFA]">-18% Delivery Time</div>
          </div>
          <div className="rounded-lg border border-white/8 bg-[#151126] p-2.5 space-y-1">
            <span className="font-mono-tech text-[8.5px] text-white/50 uppercase">Courier Telemetry</span>
            <div className="text-xs font-semibold text-white">SLA 99.4%</div>
            <div className="font-mono-tech text-[9px] text-emerald-400">Avg 16.2m</div>
          </div>
          <div className="rounded-lg border border-white/8 bg-[#151126] p-2.5 space-y-1">
            <span className="font-mono-tech text-[8.5px] text-white/50 uppercase">Cold Chain</span>
            <div className="text-xs font-semibold text-white">Temp Monitored</div>
            <div className="font-mono-tech text-[9px] text-white/60">3.8°C Target</div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/6 pt-2 font-mono-tech text-[9.5px] text-white/40">
          <span>GRAPH OPTIMIZATION IN GO</span>
          <span>WEBSOCKET REAL-TIME SYNC</span>
        </div>
      </div>
    </div>
  );
}
