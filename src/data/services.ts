export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  architecture: string;
  accentHue: 'purple' | 'lavender' | 'neon' | 'crimson';
}

export interface ServiceCategory {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  visualStyle: 'neural' | 'engineering' | 'webgl' | 'enterprise';
  services: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'artificial-intelligence',
    number: '01',
    name: 'Artificial Intelligence',
    tagline: 'Cognitive architectures & applied intelligence',
    description:
      'Production-grade AI systems engineered from custom models, multimodal pipelines, and autonomous agent orchestration.',
    visualStyle: 'neural',
    services: [
      {
        id: 'ai-app-dev',
        title: 'AI Development',
        summary: 'End-to-end intelligent web and mobile products with embedded reasoning, retrieval, and real-time inference.',
        deliverables: ['Custom LLM pipelines', 'Vector retrieval & memory', 'Streaming inference UI'],
        architecture: 'Next.js / FastAPI / Vector Indexing / Guardrailed Inference',
        accentHue: 'purple',
      },
      {
        id: 'genai-integration',
        title: 'Generative AI',
        summary: 'Seamlessly embed text, image, voice, and multimodal generation into existing product ecosystems.',
        deliverables: ['Prompt orchestration', 'Fine-tuned adapters', 'Evaluation & telemetry'],
        architecture: 'Multimodal APIs / Structured Output / Fallback Routing',
        accentHue: 'neon',
      },
      {
        id: 'ai-automation',
        title: 'AI Automation',
        summary: 'Replace brittle manual operations with self-adapting, event-driven cognitive automation.',
        deliverables: ['Document extraction', 'Automated triage & routing', 'Human-in-the-loop review'],
        architecture: 'Async Event Queues / Webhook Orchestration / Audit Trails',
        accentHue: 'lavender',
      },
      {
        id: 'ai-agents',
        title: 'AI Agents',
        summary: 'Goal-oriented multi-step agents equipped with secure tool execution, memory, and deterministic constraints.',
        deliverables: ['Tool-calling frameworks', 'Stateful agent workflows', 'Sandboxed execution'],
        architecture: 'Stateful Graphs / Tool Sandboxes / Verification Loops',
        accentHue: 'purple',
      },
      {
        id: 'computer-vision',
        title: 'Computer Vision',
        summary: 'Spatial perception, real-time object detection, segmentation, and visual inspection pipelines.',
        deliverables: ['Pose & segmentation models', 'Edge-optimized inference', 'Live camera streams'],
        architecture: 'PyTorch / ONNX / WebGPU & Edge Vision Pipelines',
        accentHue: 'crimson',
      },
      {
        id: 'ai-image-processing',
        title: 'AI-Powered Image Processing',
        summary: 'High-fidelity neural rendering, virtual try-on, garment draping, enhancement, and compositing workflows.',
        deliverables: ['Diffusion compositing', 'Subject-preserving generation', 'Batch rendering APIs'],
        architecture: 'GPU Worker Nodes / ControlNet & Segmentation Masks',
        accentHue: 'neon',
      },
      {
        id: 'intelligent-workflows',
        title: 'Intelligent Workflow Solutions',
        summary: 'Unified operational intelligence linking CRMs, internal knowledge, and cross-team decision flows.',
        deliverables: ['Semantic search portals', 'Decision copilots', 'Automated reporting'],
        architecture: 'Hybrid RAG / Role-Based Access / Real-Time Sync',
        accentHue: 'lavender',
      },
    ],
  },
  {
    id: 'software-development',
    number: '02',
    name: 'Software Development',
    tagline: 'Resilient systems crafted with surgical precision',
    description:
      'High-performance full-stack applications engineered for clarity, security, scalability, and tactile responsiveness.',
    visualStyle: 'engineering',
    services: [
      {
        id: 'custom-software',
        title: 'Custom Software',
        summary: 'Bespoke software platforms architected around your exact domain logic rather than rigid off-the-shelf templates.',
        deliverables: ['Domain modeling', 'Modular service architecture', 'Automated QA suites'],
        architecture: 'TypeScript / Python / PostgreSQL / Modular Monolith or Microservices',
        accentHue: 'purple',
      },
      {
        id: 'web-app-dev',
        title: 'Web Development',
        summary: 'Ultra-fast Next.js and React platforms combining studio-grade aesthetics with mission-critical reliability.',
        deliverables: ['SSR & Edge rendering', 'Interactive dashboards', 'Design system tokens'],
        architecture: 'Next.js App Router / React / TypeScript / Edge Caching',
        accentHue: 'neon',
      },
      {
        id: 'mobile-app-dev',
        title: 'Mobile App Development',
        summary: 'Fluid native-feeling iOS and Android applications crafted for offline resilience and instant feedback.',
        deliverables: ['iOS & Android builds', 'Push & real-time sync', 'Biometric security'],
        architecture: 'Cross-Platform Native Bridges / Local-First State',
        accentHue: 'lavender',
      },
      {
        id: 'flutter-dev',
        title: 'Flutter Development',
        summary: 'Single-codebase 60/120fps Flutter experiences with custom shaders, smooth gestures, and expressive UI.',
        deliverables: ['Custom Flutter widgets', 'Platform channel integrations', 'Store release pipelines'],
        architecture: 'Flutter / Dart / Impeller Graphics / Clean State Management',
        accentHue: 'purple',
      },
      {
        id: 'frontend-engineering',
        title: 'Frontend Engineering',
        summary: 'Pixel-exact interfaces engineered with accessibility, micro-interactions, and Core Web Vitals mastery.',
        deliverables: ['Accessible component kits', 'Motion choreography', 'Bundle optimization'],
        architecture: 'React / TypeScript / GSAP / CSS Architecture',
        accentHue: 'neon',
      },
      {
        id: 'backend-dev',
        title: 'Backend Development',
        summary: 'Secure, fault-tolerant APIs, data pipelines, and distributed services designed to scale cleanly.',
        deliverables: ['REST & GraphQL APIs', 'Database optimization', 'Auth & rate-limiting'],
        architecture: 'Node.js / Python / PostgreSQL / Redis / Queue Workers',
        accentHue: 'crimson',
      },
      {
        id: 'api-integration',
        title: 'API Integration',
        summary: 'Reliable bridges unifying payment gateways, AI providers, ERPs, logistics, and third-party webhooks.',
        deliverables: ['Idempotent webhook handlers', 'Schema adapters', 'Retry & circuit breakers'],
        architecture: 'Typed SDK Wrappers / Signature Verification / Telemetry',
        accentHue: 'lavender',
      },
    ],
  },
  {
    id: 'creative-technology',
    number: '03',
    name: 'Creative Technology',
    tagline: 'Spatial web, shaders & unforgettable digital craft',
    description:
      'Where interactive 3D engineering meets editorial art direction to turn digital brand touchpoints into living worlds.',
    visualStyle: 'webgl',
    services: [
      {
        id: 'interactive-3d',
        title: 'Interactive 3D Websites',
        summary: 'Real-time spatial storytelling with interactive camera choreography, depth lighting, and responsive geometry.',
        deliverables: ['Spatial hero worlds', 'Custom 3D scenes', 'Mobile GPU scaling'],
        architecture: 'Three.js / React Three Fiber / Procedural Geometry',
        accentHue: 'neon',
      },
      {
        id: 'webgl-experiences',
        title: '3D & WebGL Experiences',
        summary: 'Custom GLSL fragment and vertex shaders powering liquid glass refraction, fluid distortion, and particle fields.',
        deliverables: ['Custom GLSL shaders', 'Post-processing passes', '60fps frame budgeting'],
        architecture: 'WebGL2 / GLSL / Instanced Buffer Geometries',
        accentHue: 'purple',
      },
      {
        id: 'motion-design',
        title: 'Motion Design',
        summary: 'Intentional choreography across scroll timelines, kinetic typography, and spatial state transitions.',
        deliverables: ['Scroll-driven timelines', 'Kinetic type systems', 'Micro-interaction specs'],
        architecture: 'GSAP ScrollTrigger / Framer Motion / Lenis',
        accentHue: 'lavender',
      },
      {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        summary: 'Distinctive digital product design balancing expressive brand character with effortless usability.',
        deliverables: ['Editorial design systems', 'Interactive prototypes', 'Dual-theme foundations'],
        architecture: 'Tokenized Systems / Contrast & Accessibility Verification',
        accentHue: 'purple',
      },
      {
        id: 'immersive-digital',
        title: 'Immersive Digital Experiences',
        summary: 'Multi-sensory web launches, interactive product showcases, and spatial audio-visual narratives.',
        deliverables: ['Audio-reactive visuals', 'Interactive product worlds', 'Custom cursor physics'],
        architecture: 'Web Audio API / Spatial WebGL / Custom Transitions',
        accentHue: 'crimson',
      },
    ],
  },
  {
    id: 'digital-solutions',
    number: '04',
    name: 'Digital Solutions',
    tagline: 'Operational clarity & scalable transformation',
    description:
      'Connected enterprise tooling, tailored CRMs, and cloud-native workflows engineered for measurable momentum.',
    visualStyle: 'enterprise',
    services: [
      {
        id: 'business-automation',
        title: 'Business Automation',
        summary: 'Streamline multi-department bottlenecks across onboarding, approvals, notifications, and reporting.',
        deliverables: ['Workflow mapping', 'Automated notifications', 'Unified ops dashboards'],
        architecture: 'Event Pipelines / Role Permissions / Live Metrics',
        accentHue: 'purple',
      },
      {
        id: 'crm-development',
        title: 'CRM Development',
        summary: 'Vertical-specific CRMs engineered around real field workflows, pipelines, and customer lifecycles.',
        deliverables: ['Custom deal pipelines', 'Activity timelines', 'Document & invoice sync'],
        architecture: 'Relational Data Models / Real-Time Filtering / Audit Logs',
        accentHue: 'neon',
      },
      {
        id: 'enterprise-solutions',
        title: 'Enterprise Solutions',
        summary: 'Multi-tenant platforms built with strict access control, observability, and long-term maintainability.',
        deliverables: ['RBAC & SSO readiness', 'Multi-tenant architecture', 'Compliance logging'],
        architecture: 'Zero-Trust Auth / Encrypted Storage / Modular Services',
        accentHue: 'crimson',
      },
      {
        id: 'cloud-integration',
        title: 'Cloud Integration',
        summary: 'Resilient cloud infrastructure, CDN media optimization, serverless compute, and automated deployments.',
        deliverables: ['CI/CD pipelines', 'Edge media delivery', 'Health & alert monitoring'],
        architecture: 'Containerized Workloads / Object Storage / Edge CDN',
        accentHue: 'lavender',
      },
      {
        id: 'digital-transformation',
        title: 'Digital Transformation',
        summary: 'Modernize legacy spreadsheets and fragmented systems into cohesive, AI-ready digital platforms.',
        deliverables: ['System architecture audits', 'Phased data migration', 'Team enablement'],
        architecture: 'Legacy Strangler Pattern / Clean APIs / Unified UI',
        accentHue: 'purple',
      },
    ],
  },
];
