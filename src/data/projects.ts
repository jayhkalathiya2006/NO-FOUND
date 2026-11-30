export type ProjectCategory =
  | 'All'
  | 'AI'
  | 'Branding'
  | 'Digital'
  | 'Applications'
  | 'Experiments';

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  primaryCategory: Exclude<ProjectCategory, 'All'>;
  categories: Exclude<ProjectCategory, 'All'>[];
  shortDescription: string;
  overview: string;
  architectureNotes: string;
  capabilities: string[];
  techStack: string[];
  visualMode:
    | 'buildercrm'
    | 'studio-pic'
    | 'umbrella'
    | 'sudoku'
    | 'fashion-draping'
    | 'food-delivery';
  accentGradient: string;
  monogram: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'AI',
  'Branding',
  'Digital',
  'Applications',
  'Experiments',
];

export const projects: ProjectItem[] = [
  {
    id: 'buildercrm',
    slug: 'buildercrm',
    name: 'BuilderCRM',
    subtitle: 'Construction & Property Operations Platform',
    primaryCategory: 'Applications',
    categories: ['Applications', 'Digital'],
    shortDescription:
      'Purpose-built CRM platform centralizing builder pipelines, client follow-ups, site progress milestones, and document workflows.',
    overview:
      'BuilderCRM replaces fragmented spreadsheets and messaging threads with a unified operational hub tailored for builders and property development teams—connecting lead intake, site milestone tracking, and team accountability in one fast interface.',
    architectureNotes:
      'Designed around structured pipeline stages, real-time filtering, role-aware views, and clean relational tracking between projects, units, and client interactions.',
    capabilities: [
      'Custom CRM Architecture',
      'Lead & Pipeline Tracking',
      'Site Milestone Workflows',
      'Role-Based Dashboards',
    ],
    techStack: ['Next.js', 'TypeScript', 'REST APIs', 'PostgreSQL', 'Tailwind CSS'],
    visualMode: 'buildercrm',
    accentGradient: 'from-[#8B5CF6] via-[#6D28D9] to-[#1E1B4B]',
    monogram: 'B',
  },
  {
    id: 'studio-pic',
    slug: 'studio-pic',
    name: 'Studio Pic',
    subtitle: 'AI Photo Generation & Creative Visual Studio',
    primaryCategory: 'AI',
    categories: ['AI', 'Branding', 'Digital'],
    shortDescription:
      'Intelligent image generation, style-matching, and visual asset production platform for creative studios and modern brands.',
    overview:
      'Studio Pic bridges generative diffusion models with fine-grained art direction controls. It empowers creators to produce brand-consistent studio photography, lighting variations, and editorial compositions in seconds.',
    architectureNotes:
      'Engineered with low-latency GPU inference queues, custom LoRA weight swapping, WebGL-accelerated canvas comparisons, and responsive asset exports.',
    capabilities: [
      'Generative Image Studio',
      'Brand Style Alignment',
      'High-Resolution Upscaling',
      'Interactive Canvas Controls',
    ],
    techStack: ['PyTorch', 'Next.js', 'WebGL', 'FastAPI', 'Tailwind CSS'],
    visualMode: 'studio-pic',
    accentGradient: 'from-[#A855F7] via-[#8B5CF6] to-[#860107]',
    monogram: 'P',
  },
  {
    id: 'umbrella',
    slug: 'umbrella',
    name: 'Umbrella',
    subtitle: 'Expressive Community & Social Platform',
    primaryCategory: 'Applications',
    categories: ['Applications', 'Experiments'],
    shortDescription:
      'Modern social application crafted around fluid gesture navigation, real-time community feeds, and atmospheric visual storytelling.',
    overview:
      'Umbrella explores how mobile community spaces can feel tactile, calm, and expressive—combining instant media streams, threaded conversations, and responsive profile curation.',
    architectureNotes:
      'Built for smooth 60fps feed scrolling, optimistic state updates, media preloading, and intuitive touch choreography across Android and iOS form factors.',
    capabilities: [
      'Mobile UI/UX Architecture',
      'Real-Time Social Feeds',
      'Media Stream Optimization',
      'Gesture-Driven Interactions',
    ],
    techStack: ['Flutter', 'Dart', 'Realtime Streams', 'Cloud Storage', 'Motion UI'],
    visualMode: 'umbrella',
    accentGradient: 'from-[#C4B5FD] via-[#8B5CF6] to-[#3B0764]',
    monogram: 'U',
  },
  {
    id: 'sudoku-master',
    slug: 'sudoku-master',
    name: 'Sudoku Master',
    subtitle: 'Precision Logic Puzzle Application',
    primaryCategory: 'Applications',
    categories: ['Applications', 'Digital'],
    shortDescription:
      'Distraction-free logic puzzle application engineered with instant constraint validation, pencil-mark ergonomics, and adaptive solver hints.',
    overview:
      'Sudoku Master brings editorial minimalism and responsive tactile feedback to classic logic play—featuring deterministic puzzle generation, conflict highlighting, smart candidate notes, and progressive difficulty tiers.',
    architectureNotes:
      'Powered by a fast constraint-propagation solver and deterministic board generator ensuring unique solutions, snappy touch input, and zero-latency state undo/redo.',
    capabilities: [
      'Constraint-Solving Engine',
      'Unique Board Generation',
      'Tactile Grid Ergonomics',
      'Offline-First Persistence',
    ],
    techStack: ['Flutter', 'Logic Engine', 'State Persistence', 'Custom Canvas', 'Adaptive UI'],
    visualMode: 'sudoku',
    accentGradient: 'from-[#7C3AED] via-[#4C1D95] to-[#111116]',
    monogram: 'S',
  },
  {
    id: 'ai-fashion-studio',
    slug: 'ai-fashion-studio',
    name: 'AI Fashion Studio',
    subtitle: 'Generative Apparel & Fabric Intelligence',
    primaryCategory: 'AI',
    categories: ['AI', 'Experiments', 'Digital'],
    shortDescription:
      'Generative AI image processing studio designed to drape garments naturally across styled poses while preserving texture and silhouette.',
    overview:
      'AI Fashion Studio enables apparel creators and digital lookbooks to preview garment designs on diverse studio compositions using pose-aware segmentation and fabric-preserving generative pipelines.',
    architectureNotes:
      'Combines garment segmentation masks, lighting-aware neural compositing, and an interactive visual studio canvas for comparing draping variations side by side.',
    capabilities: [
      'AI Image Processing',
      'Garment Segmentation',
      'Fabric Texture Preservation',
      'Interactive Studio Canvas',
    ],
    techStack: ['Computer Vision', 'Generative AI', 'Next.js', 'Python GPU Pipeline', 'WebGL'],
    visualMode: 'fashion-draping',
    accentGradient: 'from-[#A855F7] via-[#860107] to-[#181824]',
    monogram: 'F',
  },
  {
    id: 'food-delivery-platform',
    slug: 'food-delivery-platform',
    name: 'Food Delivery Platform',
    subtitle: 'Intelligent Ordering & Routing Experience',
    primaryCategory: 'Digital',
    categories: ['AI', 'Applications', 'Digital'],
    shortDescription:
      'AI-enhanced food ordering ecosystem featuring natural-language craving discovery, smart pairing recommendations, and live dispatch clarity.',
    overview:
      'An end-to-end digital dining and delivery platform pairing conversational meal discovery with streamlined merchant menus, intelligent dietary filtering, and live order state visibility.',
    architectureNotes:
      'Engineered with semantic dish search, contextual recommendation scoring, responsive mobile-first checkout, and synchronized order status pipelines.',
    capabilities: [
      'AI Meal Discovery',
      'Smart Pairing Engine',
      'Live Order State Tracking',
      'Responsive Web & Mobile UI',
    ],
    techStack: ['AI Recommendations', 'React', 'Mobile App', 'Node.js', 'Real-Time Sync'],
    visualMode: 'food-delivery',
    accentGradient: 'from-[#A855F7] via-[#7C3AED] to-[#860107]',
    monogram: 'D',
  },
];
