'use client';

import React, { Component, useMemo, useRef, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import {
  liquidFloorFragmentShader,
  liquidFloorVertexShader,
  liquidOrbFragmentShader,
  liquidOrbVertexShader,
} from './shaders';

interface IntroSceneState {
  pointer: { x: number; y: number };
  enterHover: number;
  exiting: boolean;
}

function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 19.193 + salt * 91.731) * 47453.219;
  return x - Math.floor(x);
}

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

class IntroWebGLBoundary extends Component<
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

function IntroChamber({
  stateRef,
  reducedMotion,
}: {
  stateRef: React.MutableRefObject<IntroSceneState>;
  reducedMotion: boolean;
}) {
  const orbMatRef = useRef<THREE.ShaderMaterial>(null);
  const floorMatRef = useRef<THREE.ShaderMaterial>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const crimsonLightRef = useRef<THREE.PointLight>(null);
  const camPos = useRef({ x: 0, y: 0.3, z: 7.4 });
  const hoverLerp = useRef(0);

  const orbUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHold: { value: 0 },
      uIsLight: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const floorUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHold: { value: 0 },
      uIsLight: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const particlePositions = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = seeded(i, 1) * Math.PI * 2;
      const r = 2.8 + seeded(i, 2) * 7.5;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (seeded(i, 3) - 0.35) * 5.6;
      arr[i * 3 + 2] = Math.sin(a) * r - 2.2;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const { pointer, enterHover, exiting } = stateRef.current;

    hoverLerp.current = THREE.MathUtils.lerp(hoverLerp.current, enterHover, 0.08);
    const activeEnergy = exiting ? 1.0 : hoverLerp.current * 0.72;

    if (orbMatRef.current) {
      const u = orbMatRef.current.uniforms;
      u.uTime.value = t;
      u.uHold.value = activeEnergy;
      (u.uPointer.value as THREE.Vector2).lerp(
        new THREE.Vector2(pointer.x, pointer.y),
        0.09
      );
    }

    if (floorMatRef.current && orbMatRef.current) {
      const fu = floorMatRef.current.uniforms;
      const ou = orbMatRef.current.uniforms;
      fu.uTime.value = t;
      fu.uHold.value = ou.uHold.value;
      (fu.uPointer.value as THREE.Vector2).copy(ou.uPointer.value as THREE.Vector2);
    }

    // Mouse-responsive interactive camera + smooth push-in during Enter transition
    const targetX = pointer.x * 0.65;
    const targetY = 0.25 + pointer.y * 0.35;
    const targetZ = exiting ? 4.1 : 7.8 - hoverLerp.current * 0.65;

    camPos.current.x = THREE.MathUtils.lerp(camPos.current.x, targetX, 0.06);
    camPos.current.y = THREE.MathUtils.lerp(camPos.current.y, targetY, 0.06);
    camPos.current.z = THREE.MathUtils.lerp(camPos.current.z, targetZ, exiting ? 0.07 : 0.05);

    const cam = state.camera;
    cam.position.set(camPos.current.x, camPos.current.y, camPos.current.z);
    cam.lookAt(0, 0.15, -1.6);

    if (coreGroupRef.current && !reducedMotion) {
      coreGroupRef.current.rotation.y += delta * (0.12 + hoverLerp.current * 0.32);
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        pointer.y * 0.18,
        0.06
      );
    }

    if (ringOuterRef.current && !reducedMotion) {
      ringOuterRef.current.rotation.z += delta * (0.18 + hoverLerp.current * 0.45);
    }
    if (ringInnerRef.current && !reducedMotion) {
      ringInnerRef.current.rotation.z -= delta * (0.24 + hoverLerp.current * 0.55);
    }
    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y -= delta * 0.04;
    }
    if (crimsonLightRef.current) {
      crimsonLightRef.current.intensity = 1.1 + hoverLerp.current * 2.8;
    }
  });

  return (
    <>
      <color attach="background" args={['#08080B']} />
      <fog attach="fog" args={['#08080B', 7.5, 21]} />
      <ambientLight intensity={0.32} />
      <pointLight position={[3.6, 3.2, 3.8]} intensity={2.1} color="#8B5CF6" />
      <pointLight position={[-3.4, 1.4, 2.8]} intensity={1.65} color="#C4B5FD" />
      <pointLight ref={crimsonLightRef} position={[0, -0.8, 3.0]} intensity={1.0} color="#860107" />

      {/* Distant Architectural Glass Sanctuary Frame */}
      <group position={[0, 0.1, -4.8]}>
        {[-3.9, -2.1, 2.1, 3.9].map((x, idx) => (
          <mesh key={idx} position={[x, 1.1, Math.abs(x) * -0.18]}>
            <boxGeometry args={[0.32, 6.2, 0.55]} />
            <meshPhysicalMaterial
              color="#14131E"
              roughness={0.22}
              metalness={0.65}
              reflectivity={0.9}
            />
          </mesh>
        ))}
        <mesh position={[0, 4.0, -0.35]}>
          <boxGeometry args={[9.2, 0.36, 0.65]} />
          <meshPhysicalMaterial color="#14131E" roughness={0.24} metalness={0.65} />
        </mesh>
      </group>

      {/* Atmospheric Centerpiece Liquid Sphere & Glass Rings positioned softly behind UI */}
      <group ref={coreGroupRef} position={[0, 0.25, -2.85]}>
        <Float speed={reducedMotion ? 0 : 1.25} rotationIntensity={0.18} floatIntensity={0.35}>
          <mesh>
            <icosahedronGeometry args={[1.22, 48]} />
            <shaderMaterial
              ref={orbMatRef}
              vertexShader={liquidOrbVertexShader}
              fragmentShader={liquidOrbFragmentShader}
              uniforms={orbUniforms}
              transparent
            />
          </mesh>

          <mesh ref={ringOuterRef} rotation={[Math.PI / 3.1, 0.35, 0]}>
            <torusGeometry args={[1.95, 0.01, 16, 120]} />
            <meshStandardMaterial
              color="#C4B5FD"
              emissive="#8B5CF6"
              emissiveIntensity={0.75}
              roughness={0.12}
              metalness={0.88}
            />
          </mesh>

          <mesh ref={ringInnerRef} rotation={[-Math.PI / 3.6, -0.4, 0.2]}>
            <torusGeometry args={[2.32, 0.007, 16, 120]} />
            <meshStandardMaterial
              color="#860107"
              emissive="#860107"
              emissiveIntensity={0.85}
              roughness={0.15}
              metalness={0.85}
            />
          </mesh>
        </Float>
      </group>

      {/* Reflective Obsidian Liquid Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.85, -0.6]}>
        <planeGeometry args={[20, 20, 1, 1]} />
        <shaderMaterial
          ref={floorMatRef}
          vertexShader={liquidFloorVertexShader}
          fragmentShader={liquidFloorFragmentShader}
          uniforms={floorUniforms}
          transparent
        />
      </mesh>

      {/* Depth Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#C4B5FD"
          transparent
          opacity={0.62}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export function IntroScene3D({
  stateRef,
  reducedMotion,
}: {
  stateRef: React.MutableRefObject<IntroSceneState>;
  reducedMotion: boolean;
}) {
  const webglReady = useSyncExternalStore(subscribeNoop, detectWebGL, () => true);

  const fallback = (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(139,92,246,0.3),rgba(134,1,7,0.12)_52%,rgba(8,8,11,0.95)_80%)]"
    />
  );

  if (!webglReady) return fallback;

  return (
    <IntroWebGLBoundary fallback={fallback}>
      <div aria-hidden="true" className="absolute inset-0">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.25, 7.4], fov: 42 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: true,
            preserveDrawingBuffer: true,
          }}
        >
          <IntroChamber stateRef={stateRef} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </IntroWebGLBoundary>
  );
}
