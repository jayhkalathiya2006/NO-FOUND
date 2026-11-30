'use client';

import React, { Component, useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import type { LabExperiment } from '@/data/lab';
import { useExperience } from '@/context/ExperienceContext';

function detectWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function subscribeNoop() {
  return () => {};
}

class LabErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CosmosCore({
  shaderMode,
  spinRef,
  reducedMotion,
}: {
  shaderMode: LabExperiment['shaderMode'];
  spinRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Points>(null);

  const nodePositions = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.9 + (i % 3) * 0.25;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const spin = spinRef.current;
    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y += delta * 0.14 + spin.x * 0.05;
      outerSphereRef.current.rotation.x += spin.y * 0.04;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.35;
      innerCoreRef.current.rotation.z += delta * 0.2;
      const pulse = 1 + Math.sin(t * 2.1) * 0.07;
      innerCoreRef.current.scale.setScalar(pulse);
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y += delta * 0.08 + spin.x * 0.04;
    }
  });

  const coreColor =
    shaderMode === 'vision'
      ? '#C4B5FD'
      : shaderMode === 'ascii'
      ? '#860107'
      : shaderMode === 'neural'
      ? '#A855F7'
      : '#8B5CF6';

  const { theme } = useExperience();
  const bgHex = theme === 'light' ? '#F2EEF9' : '#08080B';

  return (
    <>
      <color attach="background" args={[bgHex]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 4]} intensity={2.4} color="#8B5CF6" />
      <pointLight position={[-4, -2, 3]} intensity={1.8} color="#860107" />

      <mesh ref={outerSphereRef}>
        <sphereGeometry args={[2.15, 24, 18]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.22} />
      </mesh>

      <mesh ref={innerCoreRef}>
        {shaderMode === 'neural' ? (
          <icosahedronGeometry args={[0.92, 1]} />
        ) : shaderMode === 'vision' ? (
          <octahedronGeometry args={[0.98, 2]} />
        ) : (
          <torusKnotGeometry args={[0.64, 0.2, 100, 16]} />
        )}
        <meshStandardMaterial
          color={coreColor}
          emissive={coreColor}
          emissiveIntensity={0.65}
          wireframe={shaderMode === 'vision' || shaderMode === 'ascii'}
          roughness={0.18}
          metalness={0.82}
        />
      </mesh>

      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#C4B5FD"
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function AsciiMatrixOverlay({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const w = (canvas.width = 480);
    const h = (canvas.height = 360);
    const chars = 'NOFOUND*+.:01';
    let t = 0;

    const render = () => {
      t += 0.04;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '11px monospace';
      for (let y = 16; y < h; y += 16) {
        for (let x = 10; x < w; x += 13) {
          const dx = (x - w / 2) / 110;
          const dy = (y - h / 2) / 110;
          const wave = Math.sin(dx * dx + dy * dy - t * 2.2) * 0.5 + 0.5;
          const idx = Math.floor(wave * (chars.length - 1));
          ctx.fillStyle =
            wave > 0.78
              ? 'rgba(168, 85, 247, 0.85)'
              : wave > 0.45
              ? 'rgba(196, 181, 253, 0.4)'
              : 'rgba(134, 1, 7, 0.35)';
          ctx.fillText(chars[idx], x, y);
        }
      }
      raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(raf);
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-55 mix-blend-screen"
    />
  );
}

export function LabCosmosCanvas({
  shaderMode,
}: {
  shaderMode: LabExperiment['shaderMode'];
}) {
  const { reducedMotion } = useExperience();
  const webglReady = useSyncExternalStore(subscribeNoop, detectWebGL, () => true);
  const dragSpin = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const damp = () => {
      dragSpin.current.x *= 0.94;
      dragSpin.current.y *= 0.94;
      raf = window.requestAnimationFrame(damp);
    };
    raf = window.requestAnimationFrame(damp);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const fallback = (
    <div className="w-full h-full flex items-center justify-center bg-(--bg-elevated)">
      <div className="w-40 h-40 rounded-full border border-[#8B5CF6]/50 animate-pulse bg-[radial-gradient(circle,rgba(168,85,247,0.45),transparent_70%)]" />
    </div>
  );

  return (
    <div
      onPointerDown={(e) => {
        dragging.current = true;
        last.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        dragSpin.current.x += (e.clientX - last.current.x) * 0.015;
        dragSpin.current.y += (e.clientY - last.current.y) * 0.015;
        last.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
      className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
    >
      {webglReady ? (
        <LabErrorBoundary fallback={fallback}>
          <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.2], fov: 45 }}>
            <CosmosCore
              shaderMode={shaderMode}
              spinRef={dragSpin}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </LabErrorBoundary>
      ) : (
        fallback
      )}

      <AsciiMatrixOverlay active={shaderMode === 'ascii'} />

      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-black/70 border border-white/15 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C4B5FD] backdrop-blur-md">
        Drag to explore cosmos
      </div>
    </div>
  );
}
