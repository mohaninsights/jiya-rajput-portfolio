export type ProjectCategory =
  | 'All'
  | 'Reels & Shorts'
  | 'Commercials'
  | 'YouTube'
  | 'Music & VFX';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  client: string;
  duration: string;
  durationSeconds: number;
  year: string;
  software: string[];
  thumbnail: string;
  imageFilter?: string;
  summary: string;
  deliverables: string;
  impact: string;
  canvasAccent: string;
  canvasSecondary: string;
}

export interface SkillItem {
  id: string;
  name: string;
  shortCode?: string;
  category: string;
  experience: string;
  highlight: string;
  accentColor: string;
  glowColor: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  quote: string;
  projectType: string;
  avatarInitials: string;
  avatarGradient: string;
}

export const HERO_PORTRAIT_URL = '/src/assets/images/hero_aanya_portrait_1796637075985.jpg';
export const ABOUT_CAMERA_URL = '/src/assets/images/about_aanya_camera_1796637076678.jpg';
export const STUDIO_SUITE_URL = '/src/assets/images/studio_editing_suite_1796637076526.jpg';
export const PORTFOLIO_SILHOUETTES_URL = '/src/assets/images/portfolio_golden_silhouettes_1796637077194.jpg';
export const PORTFOLIO_DREAM_URL = '/src/assets/images/portfolio_dream_portrait_1796637078138.jpg';
export const PORTFOLIO_NEON_URL = '/src/assets/images/portfolio_neon_cityscape_1796637077753.jpg';

export const HERO_STATS = [
  {
    id: 'exp',
    numericTarget: 2,
    suffix: '+ Years',
    label: 'Experience',
  },
  {
    id: 'projects',
    numericTarget: 50,
    suffix: '+ Projects',
    label: 'Completed',
  },
  {
    id: 'satisfaction',
    numericTarget: 100,
    suffix: '%',
    label: 'Client Satisfaction',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'premiere',
    name: 'Adobe Premiere Pro',
    shortCode: 'Pr',
    category: 'Primary NLE & Pacing',
    experience: '2+ Years · 40+ Cuts',
    highlight: 'Multi-cam narrative storytelling, rhythmic dialogue assembly, and high-retention pacing.',
    accentColor: '#9999FF',
    glowColor: 'rgba(153, 153, 255, 0.35)',
  },
  {
    id: 'after-effects',
    name: 'After Effects',
    shortCode: 'Ae',
    category: 'Motion & Compositing',
    experience: '2+ Years · Custom VFX',
    highlight: 'Kinetic typography, 3D camera tracking, seamless speed-ramps, and UI motion overlays.',
    accentColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.38)',
  },
  {
    id: 'davinci',
    name: 'DaVinci Resolve',
    category: 'Color Grading & Finishing',
    experience: 'Node-Based Grading',
    highlight: 'Film emulation LUTs, skin-tone isolation, halation look development, and HDR mastering.',
    accentColor: '#F472B6',
    glowColor: 'rgba(244, 114, 182, 0.32)',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'Short-Form Velocity',
    experience: 'Viral Reels & Shorts',
    highlight: 'Rapid hook iteration, dynamic beat-synced captions, and mobile-first retention curves.',
    accentColor: '#E2E8F0',
    glowColor: 'rgba(226, 232, 240, 0.25)',
  },
  {
    id: 'final-cut',
    name: 'Final Cut Pro',
    category: 'Magnetic Timeline',
    experience: 'Documentary & Travel',
    highlight: 'Fast proxy workflows, ProRes mastering, and crisp sound-design layering on the road.',
    accentColor: '#C084FC',
    glowColor: 'rgba(192, 132, 252, 0.36)',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    shortCode: 'Ps',
    category: 'Thumbnails & Key Art',
    experience: 'CTR-Focused Design',
    highlight: 'High-impact YouTube thumbnails, matte painting extensions, and custom title cards.',
    accentColor: '#60A5FA',
    glowColor: 'rgba(96, 165, 250, 0.32)',
  },
];

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All',
  'Reels & Shorts',
  'Commercials',
  'YouTube',
  'Music & VFX',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'horizon-wanderers',
    title: 'Horizon Seekers — Monsoon Expedition',
    category: 'YouTube',
    client: 'Rohan Verma Travel',
    duration: '04:18',
    durationSeconds: 258,
    year: '2026',
    software: ['Premiere Pro', 'DaVinci Resolve'],
    thumbnail: PORTFOLIO_SILHOUETTES_URL,
    summary:
      'An atmospheric travel documentary cut driven by binaural foley transitions, custom film halation grading, and slow-build orchestral pacing.',
    deliverables: '4K Master · 3 Vertical Teasers',
    impact: '420K+ organic views in 14 days',
    canvasAccent: '#f59e0b',
    canvasSecondary: '#a855f7',
  },
  {
    id: 'dream-big-doc',
    title: 'Dream Big — Creator Origin Story',
    category: 'Reels & Shorts',
    client: 'Riya Mehta Studio',
    duration: '01:12',
    durationSeconds: 72,
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'CapCut'],
    thumbnail: PORTFOLIO_DREAM_URL,
    summary:
      'A high-retention vertical & widescreen creator manifesto blending intimate twilight cinematography with kinetic typography and beat-matched cuts.',
    deliverables: '9:16 Reel · 16:9 Launch Film',
    impact: '1.8M+ combined plays · 64% avg completion',
    canvasAccent: '#c084fc',
    canvasSecondary: '#60a5fa',
  },
  {
    id: 'neon-pulse-mv',
    title: 'Midnight Drift — Neon Cyberpunk Visual',
    category: 'Music & VFX',
    client: 'EchoVault Records',
    duration: '03:05',
    durationSeconds: 185,
    year: '2025',
    software: ['After Effects', 'DaVinci Resolve'],
    thumbnail: PORTFOLIO_NEON_URL,
    summary:
      'High-energy music video edit featuring 3D camera-tracked neon typography, frame-accurate speed ramps, and rain-lit violet color grading.',
    deliverables: 'Music Video · Spotify Canvas Loops',
    impact: 'Featured on Indie Visual Spotlight',
    canvasAccent: '#a855f7',
    canvasSecondary: '#38bdf8',
  },
  {
    id: 'studio-workflow-ad',
    title: 'Aura Desk — Creator Hardware Launch',
    category: 'Commercials',
    client: 'Lumiere Gear',
    duration: '00:58',
    durationSeconds: 58,
    year: '2026',
    software: ['Premiere Pro', 'After Effects', 'Photoshop'],
    thumbnail: STUDIO_SUITE_URL,
    summary:
      'Sleek product launch commercial combining precision match-cuts, clean UI callout animations, and tactile mechanical sound design.',
    deliverables: 'Commercial Spot · Paid Social Cutdowns',
    impact: '3.4x ROAS across launch week',
    canvasAccent: '#9333ea',
    canvasSecondary: '#e879f9',
  },
  {
    id: 'behind-the-lens',
    title: 'Frame by Frame — Filmmaker Spotlight',
    category: 'YouTube',
    client: 'LensCraft Collective',
    duration: '06:42',
    durationSeconds: 402,
    year: '2025',
    software: ['Final Cut Pro', 'DaVinci Resolve'],
    thumbnail: ABOUT_CAMERA_URL,
    imageFilter: 'contrast(1.06) saturate(1.1)',
    summary:
      'Documentary profile capturing the craft of indie cinematography with seamless J/L audio cuts and subtle archival film textures.',
    deliverables: 'YouTube Documentary · Thumbnail Suite',
    impact: '98.4% audience like-to-dislike ratio',
    canvasAccent: '#a855f7',
    canvasSecondary: '#f472b6',
  },
  {
    id: 'echo-session-reel',
    title: 'Sound & Rhythm — 2026 Director Reel',
    category: 'Reels & Shorts',
    client: 'Editora Studio',
    duration: '00:45',
    durationSeconds: 45,
    year: '2026',
    software: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    thumbnail: HERO_PORTRAIT_URL,
    imageFilter: 'contrast(1.08) saturate(1.15)',
    summary:
      'A fast-paced showreel distillation of commercial spots, creator hooks, and custom motion graphics synced to a bespoke percussion track.',
    deliverables: 'Signature Showreel · 60fps Master',
    impact: '28+ brand inquiries generated',
    canvasAccent: '#c084fc',
    canvasSecondary: '#9333ea',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'storytelling',
    title: 'Creative Storytelling',
    detail: 'Every cut serves an emotional arc—turning raw footage into hooks that hold attention past the first 3 seconds.',
  },
  {
    id: 'modern-edits',
    title: 'Trendy & Modern Edits',
    detail: 'Clean speed-ramps, kinetic typography, and sound-first pacing calibrated for today’s attention economy.',
  },
  {
    id: 'on-time',
    title: 'On-Time Delivery',
    detail: 'Structured Frame.io review rounds and reliable turnaround schedules so your upload calendar never slips.',
  },
  {
    id: 'satisfaction',
    title: '100% Client Satisfaction',
    detail: 'Dedicated color grading, audio mixing, and aspect-ratio adaptations tailored to your exact creative brief.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'riya-mehta',
    name: 'Riya Mehta',
    role: 'Content Creator',
    company: '480K+ Subscribers',
    rating: 5,
    quote:
      "Aanya's editing skills are just amazing! She understands the vision and delivers beyond expectations.",
    projectType: 'YouTube & Instagram Reels',
    avatarInitials: 'RM',
    avatarGradient: 'from-purple-500 via-fuchsia-500 to-indigo-600',
  },
  {
    id: 'kabir-malhotra',
    name: 'Kabir Malhotra',
    role: 'Creative Director',
    company: 'Driftline Media',
    rating: 5,
    quote:
      'Her pacing and sound design elevated our product launch campaign overnight. Average watch time jumped from 38% to 71% on day one.',
    projectType: 'Brand Commercial',
    avatarInitials: 'KM',
    avatarGradient: 'from-violet-600 via-purple-500 to-blue-500',
  },
  {
    id: 'sana-kapoor',
    name: 'Sana Kapoor',
    role: 'Founder',
    company: 'Aura Botanicals',
    rating: 5,
    quote:
      'Working with Aanya feels effortless. She catches subtle brand tones in DaVinci Resolve and hits every deadline without compromises.',
    projectType: 'Social Ad Suite',
    avatarInitials: 'SK',
    avatarGradient: 'from-fuchsia-500 via-purple-600 to-rose-500',
  },
  {
    id: 'devansh-rao',
    name: 'Devansh Rao',
    role: 'Music Producer',
    company: 'EchoVault Records',
    rating: 5,
    quote:
      'The frame-accurate VFX transitions and neon grade she built for Midnight Drift gave our track the exact visual identity we dreamed of.',
    projectType: 'Music Video & VFX',
    avatarInitials: 'DR',
    avatarGradient: 'from-indigo-500 via-violet-500 to-purple-600',
  },
];
