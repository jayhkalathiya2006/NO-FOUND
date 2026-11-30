export interface LabExperiment {
  id: string;
  code: string;
  title: string;
  domain: string;
  description: string;
  shaderMode: 'liquid' | 'neural' | 'vision' | 'ascii';
  parameters: {
    label: string;
    value: string;
  }[];
}

export const labExperiments: LabExperiment[] = [
  {
    id: 'gen-ai-synthesis',
    code: 'LAB_01',
    title: 'Generative AI',
    domain: 'Multimodal Synthesis & Reasoning',
    description:
      'Exploring structured latent synthesis, adaptive tool-use orchestration, and ultra-low-latency streaming interfaces.',
    shaderMode: 'liquid',
    parameters: [
      { label: 'Focus', value: 'Latent Choreography' },
      { label: 'Mode', value: 'Fluid Simplex Field' },
      { label: 'Runtime', value: 'GLSL + Streaming' },
    ],
  },
  {
    id: 'computer-vision-mesh',
    code: 'LAB_02',
    title: 'Computer Vision',
    domain: 'Spatial Perception & Segmentation',
    description:
      'Real-time depth estimation, edge contour extraction, and semantic object masking translated directly into interactive 3D space.',
    shaderMode: 'vision',
    parameters: [
      { label: 'Focus', value: 'Contour & Depth' },
      { label: 'Mode', value: 'Optical Reticle Grid' },
      { label: 'Runtime', value: 'Vision Pipeline' },
    ],
  },
  {
    id: 'ai-agents-swarm',
    code: 'LAB_03',
    title: 'AI Agents',
    domain: 'Autonomous Multi-Step Systems',
    description:
      'Orchestrating specialized planning, execution, and verification agents with deterministic safety boundaries.',
    shaderMode: 'neural',
    parameters: [
      { label: 'Focus', value: 'Graph Consensus' },
      { label: 'Mode', value: 'Orbital Node Lattice' },
      { label: 'Runtime', value: 'Stateful Agents' },
    ],
  },
  {
    id: 'image-intelligence',
    code: 'LAB_04',
    title: 'Image Intelligence',
    domain: 'Neural Draping & Chromatic Reconstruction',
    description:
      'Bridging garment topology, lighting alignment, and diffusion guidance to render studio-quality visual transformations.',
    shaderMode: 'liquid',
    parameters: [
      { label: 'Focus', value: 'Surface Fidelity' },
      { label: 'Mode', value: 'Spectral Refraction' },
      { label: 'Runtime', value: 'GPU Inference' },
    ],
  },
  {
    id: 'intelligent-automation',
    code: 'LAB_05',
    title: 'Intelligent Automation',
    domain: 'Self-Routing Operational Pipelines',
    description:
      'Designing resilient event-driven workflows that connect unstructured data streams with structured enterprise systems.',
    shaderMode: 'ascii',
    parameters: [
      { label: 'Focus', value: 'Signal Parsing' },
      { label: 'Mode', value: 'Matrix Telemetry' },
      { label: 'Runtime', value: 'Event Mesh' },
    ],
  },
  {
    id: 'experimental-interfaces',
    code: 'LAB_06',
    title: 'Experimental Interfaces',
    domain: 'Post-Flat Kinetic Interaction',
    description:
      'Investigating refractive cursors, velocity-curved scroll surfaces, and audio-reactive spatial navigation.',
    shaderMode: 'ascii',
    parameters: [
      { label: 'Focus', value: 'Tactile Mechanics' },
      { label: 'Mode', value: 'ASCII Signal Field' },
      { label: 'Runtime', value: 'Canvas + WebGL' },
    ],
  },
  {
    id: '3d-web-technology',
    code: 'LAB_07',
    title: '3D Web Technology',
    domain: 'Custom Shaders & Real-Time Worlds',
    description:
      'Pushing GPU-accelerated storytelling inside the browser with instanced geometry, PBR glass, and mobile frame budgeting.',
    shaderMode: 'neural',
    parameters: [
      { label: 'Focus', value: 'Spatial Graphics' },
      { label: 'Mode', value: 'Geodesic Cosmos' },
      { label: 'Runtime', value: 'Three.js / GLSL' },
    ],
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'DISCOVER',
    subtitle: 'Understand the challenge and opportunity.',
    detail:
      'Deep architectural reconnaissance across domain workflows, user friction, AI feasibility, and hidden leverage points.',
  },
  {
    step: '02',
    title: 'STRATEGIZE',
    subtitle: 'Define the right technology and solution.',
    detail:
      'Selecting the exact model topology, data model, rendering budget, and product roadmap without bloated complexity.',
  },
  {
    step: '03',
    title: 'DESIGN',
    subtitle: 'Create the experience and architecture.',
    detail:
      'Fusing editorial visual direction, kinetic motion language, spatial 3D surfaces, and crystal-clear system architecture.',
  },
  {
    step: '04',
    title: 'DEVELOP',
    subtitle: 'Engineer and implement the product.',
    detail:
      'Disciplined full-stack TypeScript, AI pipelines, mobile engineering, and WebGL craft built with strict verification.',
  },
  {
    step: '05',
    title: 'DEPLOY',
    subtitle: 'Launch, test and optimize.',
    detail:
      'Production hardening across Core Web Vitals, edge caching, API validation, accessibility, and real-device responsiveness.',
  },
  {
    step: '06',
    title: 'EVOLVE',
    subtitle: 'Improve continuously through innovation.',
    detail:
      'Iterating with emerging AI capabilities, real telemetry, and continuous visual & engineering refinement.',
  },
] as const;

export const differentiators = [
  {
    index: '01',
    title: 'AI-First Thinking',
    headline: 'Intelligence embedded at the architectural root.',
    description:
      'We design products around what intelligence unlocks natively—from agentic workflows to computer vision—rather than bolting a generic chatbot onto static pages.',
    metricTag: 'COGNITIVE CORE',
  },
  {
    index: '02',
    title: 'Custom Engineering',
    headline: 'Bespoke systems, never cookie-cutter kits.',
    description:
      'Every data model, API boundary, and interface surface is engineered for your exact domain constraints and performance targets.',
    metricTag: 'ZERO TEMPLATE',
  },
  {
    index: '03',
    title: 'Creative Problem-Solving',
    headline: 'Art direction meets systems rigor.',
    description:
      'Complex engineering feels effortless when paired with bold visual clarity, spatial depth, and intentional interaction design.',
    metricTag: 'STUDIO + LAB',
  },
  {
    index: '04',
    title: 'Modern Technologies',
    headline: 'Production-proven across Web, Mobile, AI & WebGL.',
    description:
      'Next.js, TypeScript, Flutter, Python AI pipelines, Three.js, and custom GLSL shaders working harmoniously in production.',
    metricTag: 'FULL STACK',
  },
  {
    index: '05',
    title: 'User-Focused Experiences',
    headline: 'Memorable atmosphere without sacrificing clarity.',
    description:
      'Smooth scrolling, responsive ergonomics, accessible semantics, and crisp readability across desktop and mobile devices.',
    metricTag: 'HUMAN FIRST',
  },
  {
    index: '06',
    title: 'Continuous Innovation',
    headline: 'Built in our AI Lab before the market catches up.',
    description:
      'Our internal R&D experiments continuously translate frontier models and creative shaders into reliable client software.',
    metricTag: 'NEXT HORIZON',
  },
] as const;
