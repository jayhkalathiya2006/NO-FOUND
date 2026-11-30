'use client';

import React, { Component, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { useExperience } from '@/context/ExperienceContext';

interface InteractiveState {
  pointer: { x: number; y: number };
  dragOffset: { x: number; y: number };
  holdIntensity: number;
}

const minimalHeroVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const minimalHeroFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHold;
  uniform float uIsLight;
  uniform vec2 uPointer;
  uniform vec2 uDrag;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 p = uv - 0.5;

    // Gentle drift from time + subtle user drag / pointer offset
    float t = uTime * 0.22;
    vec2 flowUv = uv + vec2(uDrag.x * 0.14 + uPointer.x * 0.04, -uDrag.y * 0.1 + uPointer.y * 0.03);

    // Two calm, smooth diagonal silk ribbons
    float waveA = sin(flowUv.x * 3.4 + t + sin(flowUv.y * 2.2 - t * 0.7)) * 0.5 + 0.5;
    float waveB = cos(flowUv.x * 2.1 - t * 0.8 + flowUv.y * 3.1) * 0.5 + 0.5;
    float silk = smoothstep(0.18, 0.92, waveA * 0.58 + waveB * 0.42);

    // Keep text center airy while illuminating lower horizon & upper corner mist cleanly
    float horizonGlow = exp(-pow((uv.y - 0.16) * 2.45, 2.0));
    float upperMist = smoothstep(0.95, 0.35, length(p - vec2(0.28, 0.34))) * 0.45;
    float pointerFocus = exp(-length((p - uPointer * 0.28)) * (3.2 - uHold * 1.1));

    // Dark (#08080B) vs Light (#FAF9FE) bases with NO FOUND palette
    vec3 darkBase = vec3(0.031, 0.031, 0.043);      // #08080B
    vec3 lightBase = vec3(0.980, 0.976, 0.996);     // #FAF9FE
    vec3 baseCol = mix(darkBase, lightBase, uIsLight);

    vec3 electricPurple = vec3(0.545, 0.361, 0.965); // #8B5CF6
    vec3 softLavender = vec3(0.769, 0.710, 0.992);   // #C4B5FD
    vec3 deepCrimson = vec3(0.525, 0.004, 0.027);    // #860107

    float mistStrength = (silk * 0.26 + horizonGlow * 0.34 + upperMist * 0.18);
    float lightScale = mix(1.0, 0.42, uIsLight);

    vec3 col = mix(baseCol, electricPurple * mix(0.85, 0.95, uIsLight), mistStrength * lightScale);
    col = mix(col, softLavender * mix(0.75, 0.85, uIsLight), pointerFocus * (0.22 + uHold * 0.22) * lightScale);

    // Subtle deep crimson whisper along lower outer silhouette when pressing/holding
    float crimsonRim = horizonGlow * silk * (0.12 + uHold * 0.38);
    col = mix(col, deepCrimson, crimsonRim * mix(0.65, 0.16, uIsLight));

    gl_FragColor = vec4(col, 1.0);
  }
`;

function seededNoise(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function subscribeNoop() {
  return () => {};
}

class WebGLErrorBoundary extends Component<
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

function MinimalHorizonScene({
  interactiveRef,
  isLight,
  isMobile,
  reducedMotion,
}: {
  interactiveRef: React.MutableRefObject<InteractiveState>;
  isLight: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const camTarget = useRef({ x: 0, y: 0 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHold: { value: 0 },
      uIsLight: { value: isLight ? 1 : 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uDrag: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const particleCount = 110;
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      arr[i * 3] = (seededNoise(i, 1) - 0.5) * 14;
      arr[i * 3 + 1] = (seededNoise(i, 2) - 0.5) * 8.5;
      arr[i * 3 + 2] = (seededNoise(i, 3) - 0.5) * 3.5 - 1.5;
    }
    return arr;
  }, [particleCount]);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const { pointer, dragOffset, holdIntensity } = interactiveRef.current;

    if (matRef.current) {
      const u = matRef.current.uniforms;
      u.uTime.value = t;
      u.uIsLight.value = isLight ? 1 : 0;
      u.uHold.value = THREE.MathUtils.lerp(u.uHold.value as number, holdIntensity, 0.08);
      (u.uPointer.value as THREE.Vector2).lerp(new THREE.Vector2(pointer.x, pointer.y), 0.06);
      (u.uDrag.value as THREE.Vector2).lerp(new THREE.Vector2(dragOffset.x, dragOffset.y), 0.07);
    }

    // Gentle parallax drift
    camTarget.current.x = THREE.MathUtils.lerp(
      camTarget.current.x,
      pointer.x * 0.18 + dragOffset.x * 0.45,
      0.05
    );
    camTarget.current.y = THREE.MathUtils.lerp(
      camTarget.current.y,
      pointer.y * 0.12 + dragOffset.y * 0.3,
      0.05
    );

    const cam = state.camera;
    cam.position.set(camTarget.current.x, camTarget.current.y, 5.2);
    cam.lookAt(0, 0, -2);

    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y += delta * (0.015 + holdIntensity * 0.05);
      particlesRef.current.position.x = -camTarget.current.x * 0.35;
      particlesRef.current.position.y = -camTarget.current.y * 0.25;
    }
  });

  const bgHex = isLight ? '#FAF9FE' : '#08080B';

  return (
    <>
      <color attach="background" args={[bgHex]} />

      {/* Smooth Minimal Aurora Gradient Canvas */}
      <mesh position={[0, 0, -3]}>
        <planeGeometry args={[20, 12, 1, 1]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={minimalHeroVertexShader}
          fragmentShader={minimalHeroFragmentShader}
          uniforms={uniforms}
          depthWrite={false}
        />
      </mesh>

      {/* Whisper-quiet ambient dust motes */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.022 : 0.018}
          color={isLight ? '#7C3AED' : '#C4B5FD'}
          transparent
          opacity={isLight ? 0.3 : 0.34}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export function LiquidHeroCanvas({
  interactiveRef,
}: {
  interactiveRef: React.MutableRefObject<InteractiveState>;
}) {
  const { reducedMotion } = useExperience();
  const webglReady = useSyncExternalStore(subscribeNoop, detectWebGL, () => true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const fallback = (
    <div
      className="absolute inset-0 transition-colors duration-500 bg-[radial-gradient(circle_at_50%_78%,rgba(139,92,246,0.22),rgba(8,8,11,1)_72%)]"
    />
  );

  if (!webglReady) return fallback;

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className="absolute inset-0 bg-(--bg-primary) transition-colors duration-500">
        <Canvas
          dpr={[1, isMobile ? 1.35 : 1.65]}
          camera={{ position: [0, 0, 5.2], fov: 45 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: false,
            preserveDrawingBuffer: true,
          }}
        >
          <MinimalHorizonScene
            interactiveRef={interactiveRef}
            isLight={false}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
