import type { Metadata } from 'next';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.lakxhya.in'
).replace(/\/+$/, '');

export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function resolvePostOgImage(thumbnailUrl?: string | null): string {
  const trimmed = thumbnailUrl?.trim();
  if (!trimmed) return absoluteUrl('/og-image.png');
  return /^https?:\/\//i.test(trimmed) ? trimmed : absoluteUrl(trimmed);
}

export function thumbnailAsset(file: string): string {
  const endpoint = (
    process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT ??
    'https://ik.imagekit.io/lksimgshub'
  ).replace(/\/+$/, '');
  return `${endpoint}/thumbnails/${file}?v=2`;
}

export function musicAsset(file: string): string {
  const endpoint = (
    process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT ??
    'https://ik.imagekit.io/lksimgshub'
  ).replace(/\/+$/, '');
  return `${endpoint}/music/${file}`;
}

export const PERSON = {
  name: 'Lakshya Kumar',
  givenName: 'Lakshya',
  familyName: 'Kumar',
  handle: 'Lakxhya',
  alternateNames: [
    'Lakshya',
    'Lakxhya',
    'lakshyakumar266',
    'lakshya kumar',
    'lakshyakumar',
    'lakshya_kumar',
    'lakshyakumar_',
  ],
  jobTitle: 'System Architect, Full-Stack Developer & Co-Founder / CTO',
  headline:
    'System Architect, Full-Stack Developer & Real-Time AI Infrastructure Engineer',
  seoDescription:
    'Lakshya Kumar is a System Architect & CTO at HermesWorkspace, building TypeScript microservices, WebRTC SFUs & AI apps.',
  shortBio:
    'Lakshya Kumar is a System Architect, Full-Stack Developer, and Co-Founder & CTO at HermesWorkspace based in Ranchi, India — building TypeScript & Fastify microservices, classroom-scale WebRTC (mediasoup SFU), distributed systems, Redis infrastructure, and AI-powered applications.',
  location: {
    city: 'Ranchi',
    region: 'Jharkhand',
    country: 'India',
    countryCode: 'IN',
  },
  organization: {
    name: 'HermesWorkspace',
    url: 'https://hermesworkspace.com',
    role: 'Co-Founder & CTO',
    started: '2026',
    description:
      'Unified communication, academic coordination, live classes, and institutional management platform for schools and coaching institutes.',
  },
  avatarUrl: absoluteUrl('/avtar-cat.jpg'),
  portraitUrl: absoluteUrl('/avtar-y2k.jpg'),
  resumePdfUrl:
    'https://ik.imagekit.io/lksimgshub/portfolio_lakxhya.in/lakshya_resume_alt.pdf',
  social: {
    github: 'https://github.com/Lakshyakumar266',
    x: 'https://x.com/lakshyakumar266',
    linkedin: 'https://www.linkedin.com/in/lakshyakumar266',
    hermesworkspace: 'https://hermesworkspace.com',
  },
  sameAs: [
    'https://www.lakxhya.in',
    'https://github.com/Lakshyakumar266',
    'https://x.com/lakshyakumar266',
    'https://www.linkedin.com/in/lakshyakumar266',
    'https://hermesworkspace.com',
  ],
  knowsAbout: [
    'System Architecture',
    'Full-Stack Development',
    'Distributed Systems',
    'Full-Stack Systems Architecture',
    'WebRTC',
    'mediasoup SFU',
    'Real-Time Communication Infrastructure',
    'TypeScript',
    'Fastify',
    'Next.js',
    'React',
    'React Native',
    'Bun',
    'Node.js',
    'Python',
    'PostgreSQL',
    'Redis',
    'Prisma',
    'WebSockets',
    'AI Engineering',
    'Voice AI & Whisper ASR',
    'Docker & CI/CD',
  ],
} as const;

export interface ExperiencePosition {
  title: string;
  employmentType: string;
  period: string;
  duration?: string | null;
  icon: 'code' | 'layers' | 'briefcase' | 'terminal';
  bullets: string[];
  skills: string[];
}

export interface WorkExperienceEntry {
  slug: string;
  company: string;
  companyUrl?: string | null;
  location: string;
  workMode: string;
  isCurrent: boolean;
  positions: ExperiencePosition[];
}

export const WORK_EXPERIENCES: readonly WorkExperienceEntry[] = [
  {
    slug: 'hermesworkspace',
    company: 'HermesWorkspace',
    companyUrl: 'https://hermesworkspace.com',
    location: 'Ranchi, India',
    workMode: 'Remote',
    isCurrent: true,
    positions: [
      {
        title: 'Co-Founder & CTO',
        employmentType: 'Full-time',
        period: '01.2026 — Present',
        duration: 'Current',
        icon: 'layers',
        bullets: [
          'Architected a TypeScript and Fastify microservices monorepo powering four web applications and a React Native client.',
          'Built a classroom-scale WebRTC + mediasoup SFU video stack with simulcast on web, H.264 for native mobile, and separated class, meeting, and webinar topologies.',
          'Designed multi-node SFU deployment with deterministic meeting-to-node affinity, Redis pub/sub presence, and cursor-paginated WebSockets.',
          'Owned end-to-end cloud infrastructure, automated CI/CD workflows, and production reliability.',
        ],
        skills: [
          'TypeScript',
          'Fastify',
          'WebRTC',
          'mediasoup',
          'Redis',
          'WebSockets',
          'Next.js',
          'React Native',
          'PostgreSQL',
          'Docker',
        ],
      },
    ],
  },
  {
    slug: 'freelance-engineering',
    company: 'Independent Freelance',
    companyUrl: 'https://github.com/Lakshyakumar266',
    location: 'India',
    workMode: 'Remote',
    isCurrent: true,
    positions: [
      {
        title: 'Full-Stack & Systems Engineer',
        employmentType: 'Freelance',
        period: '06.2024 — Present',
        duration: 'Ongoing',
        icon: 'code',
        bullets: [
          'Shipped end-to-end SaaS products, booking platforms, and real-time dashboards for early-stage founders from architecture to production deployment.',
          'Built low-latency REST and WebSocket APIs with PostgreSQL, Redis caching, background workers, and automated CI/CD.',
          'Delivered responsive Next.js and React Native interfaces with smooth interaction design and crisp performance.',
        ],
        skills: [
          'TypeScript',
          'Next.js',
          'React',
          'Node.js',
          'PostgreSQL',
          'Redis',
          'Tailwind CSS',
          'REST & WebSockets',
        ],
      },
    ],
  },
];

export interface LanguageSpec {
  slug: string;
  name: string;
  color: string;
  iconKey: string;
  customSvg?: string | null;
  iconUrl?: string | null;
}

export const SEED_LANGUAGES: readonly LanguageSpec[] = [
  {
    slug: 'typescript',
    name: 'TypeScript',
    color: '#3178C6',
    iconKey: 'typescript',
  },
  {
    slug: 'javascript',
    name: 'JavaScript',
    color: '#F7DF1E',
    iconKey: 'javascript',
  },
  { slug: 'python', name: 'Python', color: '#3776AB', iconKey: 'python' },
  { slug: 'nextjs', name: 'Next.js', color: '#FFFFFF', iconKey: 'nextjs' },
  { slug: 'react', name: 'React', color: '#61DAFB', iconKey: 'react' },
  { slug: 'bun', name: 'Bun', color: '#FBF0DF', iconKey: 'bun' },
  { slug: 'nodejs', name: 'Node.js', color: '#5FA04E', iconKey: 'nodejs' },
  { slug: 'express', name: 'Express', color: '#FFFFFF', iconKey: 'express' },
  { slug: 'fastify', name: 'Fastify', color: '#FFFFFF', iconKey: 'fastify' },
  {
    slug: 'postgresql',
    name: 'PostgreSQL',
    color: '#336791',
    iconKey: 'postgres',
  },
  { slug: 'redis', name: 'Redis', color: '#DC382D', iconKey: 'redis' },
  { slug: 'prisma', name: 'Prisma', color: '#5A67D8', iconKey: 'prisma' },
  { slug: 'docker', name: 'Docker', color: '#2496ED', iconKey: 'docker' },
  { slug: 'webrtc', name: 'WebRTC', color: '#00B0FF', iconKey: 'webrtc' },
  { slug: 'threejs', name: 'Three.js', color: '#38BDF8', iconKey: 'threejs' },
  {
    slug: 'tailwind',
    name: 'Tailwind CSS',
    color: '#38BDF8',
    iconKey: 'tailwind',
  },
  { slug: 'vite', name: 'Vite', color: '#646CFF', iconKey: 'vite' },
  {
    slug: 'websockets',
    name: 'WebSockets',
    color: '#34D399',
    iconKey: 'websockets',
  },
  { slug: 'mqtt', name: 'MQTT', color: '#F472B6', iconKey: 'mqtt' },
  { slug: 'clerk', name: 'Clerk', color: '#6C47FF', iconKey: 'clerk' },
  { slug: 'razorpay', name: 'Razorpay', color: '#3395FF', iconKey: 'razorpay' },
  { slug: 'n8n', name: 'n8n', color: '#EA4B71', iconKey: 'n8n' },
];

export const DEFAULT_SHORT_BIO_POINTS: readonly string[] = [
  'Co-Founder & CTO at HermesWorkspace — architecting TypeScript/Fastify microservices, WebRTC + mediasoup SFU video, and Redis real-time messaging.',
  'Self-taught full-stack systems builder from Ranchi, India — shipping end-to-end across TypeScript, React, Bun, Python, and DevOps.',
  'Obsessed with performance, crisp interactions, and end-to-end production ownership.',
];

export const DEFAULT_LONG_BIO: readonly string[] = [
  "I'm Lakshya Kumar (most folks online know me as Lakxhya) — a self-taught full-stack systems engineer based in Ranchi, India. I got hooked on software by wanting to understand every layer between a user's click and the metal, from crisp interface motion all the way down to WebSockets, media servers, and deployment pipelines.",
  'Currently, I am Co-Founder & CTO at HermesWorkspace, where I own the engineering architecture end to end. I built our TypeScript & Fastify microservices backend powering 4 web apps and a React Native client, engineered a classroom-scale WebRTC + mediasoup SFU video system with simulcast and H.264, and designed our Redis-backed pub/sub messaging and CI/CD infrastructure.',
  'Outside of HermesWorkspace, I spend my nights shipping focused builds and wild experiments — including AiAkari (60fps Three.js 3D VRM voice companion with Whisper ASR & FFT lip sync), HabitRace (competitive habit streaks backed by Express, Prisma, and Redis), openGatherTown (2D spatial hangout world), and InstaVibely (real-time Instagram DM automation via MQTT and Neon PostgreSQL).',
  'I care about ownership, fast feedback loops, and building software that feels intentional in every detail.',
];

export interface ProjectEntry {
  slug: string;
  title: string;
  projectKind: 'main' | 'mini';
  year: string;
  category: string;
  role: string;
  description: string;
  thumbnailUrl?: string | null;
  liveUrl?: string | null;
  repoUrl?: string | null;
  stack: string[];
  languages?: LanguageSpec[];
  featured: boolean;
}

export const PROJECTS: readonly ProjectEntry[] = [
  {
    slug: 'aiakari',
    title: 'AiAkari',
    projectKind: 'main',
    year: '2026',
    category: 'Interactive 3D AI Companion',
    role: 'Creator & Architect',
    description:
      '60fps Three.js 3D VRM voice companion with full-duplex WebSockets, live Whisper ASR, and FFT lip sync.',
    thumbnailUrl: thumbnailAsset('aiakari.jpg'),
    liveUrl: 'https://aiakari.tech',
    stack: ['TypeScript', 'Three.js', 'WebSockets', 'Python'],
    featured: true,
  },
  {
    slug: 'habitrace',
    title: 'HabitRace',
    projectKind: 'main',
    year: '2026',
    category: 'Social Accountability SaaS',
    role: 'Creator',
    description:
      'Competitive social habit-streak tracking backed by Express, Prisma, PostgreSQL, and live Redis leaderboards.',
    thumbnailUrl: thumbnailAsset('habitrace.jpg'),
    liveUrl: 'https://github.com/Lakshyakumar266/HabitRace',
    repoUrl: 'https://github.com/Lakshyakumar266/HabitRace',
    stack: [
      'TypeScript',
      'Next.js',
      'Express',
      'Prisma',
      'Redis',
      'PostgreSQL',
    ],
    featured: true,
  },
  {
    slug: 'opengathertown',
    title: 'openGatherTown',
    projectKind: 'main',
    year: '2026',
    category: '2D Spatial Virtual World',
    role: 'Creator',
    description:
      '2D top-down spatial hangout world built with React 19, HTML5 Canvas, Wave Function Collapse maps, and WebRTC.',
    thumbnailUrl: thumbnailAsset('opengathertown.jpg'),
    liveUrl: 'https://opengather.lakxhya.in',
    repoUrl: 'https://github.com/Lakshyakumar266/openGatherTown',
    stack: ['TypeScript', 'React', 'Vite', 'Bun', 'WebRTC'],
    featured: true,
  },
  {
    slug: 'instavibely',
    title: 'InstaVibely',
    projectKind: 'main',
    year: '2026',
    category: 'DM Automation & Content Vault',
    role: 'Creator',
    description:
      'Real-time Instagram DM automation capturing shared Reels, Posts, and Audio tracks via MQTT into Neon PostgreSQL.',
    thumbnailUrl: thumbnailAsset('instavibely.jpg'),
    liveUrl: 'https://github.com/Lakshyakumar266/instaVibely',
    repoUrl: 'https://github.com/Lakshyakumar266/instaVibely',
    stack: ['Python', 'PostgreSQL', 'MQTT', 'n8n'],
    featured: true,
  },
  {
    slug: 'bloodnet',
    title: 'BloodNet',
    projectKind: 'main',
    year: '2026',
    category: 'Healthcare & Forecasting Infrastructure',
    role: 'Creator',
    description:
      'Predictive emergency blood shortage network using FEFO forecasting, cross-hospital matching, and tool-calling AI.',
    thumbnailUrl: thumbnailAsset('bloodnet.jpg'),
    liveUrl: 'https://blood-net-blond.vercel.app',
    repoUrl: 'https://github.com/Lakshyakumar266/BloodNet',
    stack: ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Tailwind CSS'],
    featured: true,
  },
  {
    slug: 'flowpilot',
    title: 'FlowPilot',
    projectKind: 'main',
    year: '2026',
    category: 'Project Workspace & Analytics',
    role: 'Creator',
    description:
      'Lightweight Kanban and project workspace for engineering teams featuring sprint analytics and a crisp soft-brutalist UI.',
    thumbnailUrl: thumbnailAsset('flowpilot.jpg'),
    liveUrl: 'https://flowpilot-omega-woad.vercel.app',
    repoUrl: 'https://github.com/Lakshyakumar266/flowpilot',
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    featured: true,
  },
  {
    slug: 'nice-cards',
    title: 'Nice Cards',
    projectKind: 'mini',
    year: '2026',
    category: 'PDF Card Studio & Commerce',
    role: 'Developer',
    description:
      'Built as freelancing work for a client — a custom PDF invitation editor and storefront built with Next.js, Bun, Slate.js, pdf-lib, Clerk, Prisma, and Razorpay.',
    thumbnailUrl: null,
    liveUrl: 'https://nice-cards-nu.vercel.app',
    repoUrl: null,
    stack: ['Next.js', 'Bun', 'TypeScript', 'Prisma', 'Clerk', 'Razorpay'],
    featured: false,
  },
  {
    slug: 'licensetrace',
    title: 'LicenseTrace',
    projectKind: 'mini',
    year: '2026',
    category: 'Developer Tooling & Audit Skill',
    role: 'Creator',
    description:
      'Read-only, evidence-first OSS license auditing workflow and portable CLI agent skill with 29 automated checks on Bun.',
    thumbnailUrl: null,
    liveUrl: null,
    repoUrl: 'https://github.com/Lakshyakumar266/licensetrace',
    stack: ['TypeScript', 'Bun'],
    featured: false,
  },
  {
    slug: 'prompttrap',
    title: 'PromptTrap',
    projectKind: 'mini',
    year: '2026',
    category: 'AI Security Harness',
    role: 'Creator',
    description:
      'Local-first test harness evaluating whether browser agents follow safety boundaries when pages hide prompt injections.',
    thumbnailUrl: null,
    liveUrl: null,
    repoUrl: 'https://github.com/Lakshyakumar266/promptTrap',
    stack: ['TypeScript', 'JavaScript'],
    featured: false,
  },
  {
    slug: 'hackerhouse-builder-card',
    title: 'Hacker House Builder Card',
    projectKind: 'mini',
    year: '2026',
    category: 'Creative Canvas Tool',
    role: 'Creator',
    description:
      'Interactive 1080×1350 builder badge editor with template presets, live image cropping, and high-DPI PNG pass exports.',
    thumbnailUrl: null,
    liveUrl: 'https://hacker-house-builder-card-generator.vercel.app',
    repoUrl:
      'https://github.com/Lakshyakumar266/hackerHouse-builder-card-generator',
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    featured: false,
  },
  {
    slug: 'fbx2vrma-converter',
    title: 'FBX2VRMA Converter',
    projectKind: 'mini',
    year: '2026',
    category: '3D Animation Pipeline',
    role: 'Creator',
    description:
      'Browser conversion pipeline transforming Mixamo / Autodesk FBX motion rigs directly into VRM animation clips.',
    thumbnailUrl: null,
    liveUrl: null,
    repoUrl: 'https://github.com/Lakshyakumar266/fbx2vrma-converter',
    stack: ['TypeScript', 'Three.js'],
    featured: false,
  },
  {
    slug: 'podacity',
    title: 'Podacity',
    projectKind: 'mini',
    year: '2021',
    category: 'Audio Streaming Engine',
    role: 'Creator',
    description:
      'Web-based podcast discovery, metadata indexing, and audio streaming application built on Flask.',
    thumbnailUrl: null,
    liveUrl: null,
    repoUrl: 'https://github.com/Lakshyakumar266/Podacity',
    stack: ['Python'],
    featured: false,
  },
];

export interface BlogPostEntry {
  slug: string;
  title: string;
  excerpt: string;
  markdownBody: string;
  contentLexical?: unknown;
  thumbnailUrl: string;
  tags: string[];
  readTime: string;
  isDummy: boolean;
  publishedAt: string;
}

export interface MusicTrackEntry {
  slug: string;
  title: string;
  artist: string;
  artworkUrl: string;
  audioUrl: string;
  originalUrl?: string | null;
}

export const MUSIC_TRACKS: readonly MusicTrackEntry[] = [
  {
    slug: 'self-control',
    title: 'Self Control',
    artist: 'Laura Branigan',
    artworkUrl: musicAsset('self-control.png'),
    audioUrl: musicAsset('self-control.mp3'),
    originalUrl: 'https://open.spotify.com/track/6JNJERZGJwDVgkmbohBw7u',
  },
  {
    slug: '100-million',
    title: '100 Million',
    artist: 'Karan Aujla, DIVINE',
    artworkUrl: musicAsset('100-million.jpg'),
    audioUrl: musicAsset('100-million.mp3'),
    originalUrl: 'https://open.spotify.com/track/4d9L3a4gE2t6m195QxP1gD',
  },
  {
    slug: 'admirin-you',
    title: "Admirin' You",
    artist: 'Karan Aujla, Ikky, Preston Pablo',
    artworkUrl: musicAsset('admirin-you.png'),
    audioUrl: musicAsset('admirin-you.mp3'),
    originalUrl: 'https://open.spotify.com/track/6NJ8Z5GDoHe47R6gGX6sLq',
  },
  {
    slug: 'mf-gabhru',
    title: 'MF Gabhru',
    artist: 'Karan Aujla • P-POP CULTURE',
    artworkUrl: musicAsset('mf-gabhru.jpg'),
    audioUrl: musicAsset('mf-gabhru.mp3'),
    originalUrl: 'https://open.spotify.com/track/1jjmRJyc4A8bzH9PlLQdG3',
  },
  {
    slug: 'i-really-do',
    title: 'I Really Do...',
    artist: 'Karan Aujla, Ikky • P-POP CULTURE',
    artworkUrl: musicAsset('p-pop-culture.jpg'),
    audioUrl: musicAsset('i-really-do.mp3'),
    originalUrl: 'https://open.spotify.com/track/2Dp6icDc5dvYnWvxZOjj75',
  },
];

export const DUMMY_BLOG_POSTS: readonly BlogPostEntry[] = [
  {
    slug: 'sample-webrtc-mediasoup-sfu',
    title: 'Designing Classroom-Scale WebRTC with a Multi-Node mediasoup SFU',
    excerpt:
      'Architecture notes on simulcast routing, deterministic meeting affinity, and sub-100ms presence.',
    markdownBody:
      'Scaling live classrooms demands predictable routing across worker nodes, separate signaling topologies for meetings versus webinars, and crisp fallback paths for mobile H.264 streams.\n\n## Core Architecture\n\n- Deterministic consistent-hashing ring mapping meeting rooms to SFU workers.\n- Separated teacher simulcast tiers and lightweight student audio consumers.\n- Redis pub/sub presence fanout with sub-100ms reconnect recovery.',
    thumbnailUrl: thumbnailAsset('blog-webrtc.jpg'),
    tags: ['WebRTC', 'mediasoup', 'Architecture'],
    readTime: '5 min read',
    isDummy: false,
    publishedAt: '2026-12-01',
  },
  {
    slug: 'sample-fastify-redis-websockets',
    title: 'Cursor-Based WebSocket Pagination & Presence in Fastify + Redis',
    excerpt:
      'Keeping cursor-paginated rooms, pub/sub fanout, and reconnect storms predictable under load.',
    markdownBody:
      'High-frequency WebSocket backends break down quickly when pagination relies on fragile offsets or unbounded broadcast loops.\n\n## Key Techniques\n\n- Keyset cursor pagination keyed by monotonic timestamps and message ULIDs.\n- Fastify plugin encapsulation with per-room Redis pub/sub channels.\n- Exponential jittered client reconnection to eliminate thundering herds.',
    thumbnailUrl: thumbnailAsset('blog-microservices.jpg'),
    tags: ['TypeScript', 'Fastify', 'Redis'],
    readTime: '4 min read',
    isDummy: false,
    publishedAt: '2026-11-18',
  },
  {
    slug: 'sample-full-duplex-voice-ai-vrm',
    title: 'Building Sub-Second Full-Duplex Voice AI for a 60fps 3D VRM Avatar',
    excerpt:
      'Streaming Whisper ASR, sentence-chunked TTS, and FFT viseme synchronization over a single WebSocket.',
    markdownBody:
      'Making a 3D VRM companion feel alive requires overlapping speech detection, fast LLM token streaming, and real-time audio analysis at 60 frames per second.\n\n## Pipeline Breakdown\n\n- Silero VAD chunking streamed over WebSockets to Whisper ASR.\n- Sentence-boundary TTS synthesis overlapping the LLM token stream.\n- Web Audio API FFT bands mapped smoothly onto VRM facial blendshapes.',
    thumbnailUrl: thumbnailAsset('blog-voice-ai.jpg'),
    tags: ['Voice AI', 'Three.js', 'VRM'],
    readTime: '6 min read',
    isDummy: false,
    publishedAt: '2026-11-02',
  },
];

export interface ExperimentEntry {
  slug: string;
  name: string;
  url: string;
  tagline: string;
  description: string;
  tags: string[];
}

export const EXPERIMENTS: readonly ExperimentEntry[] = [
  {
    slug: 'aiakari-vrm',
    name: 'AiAkari (3D VRM Companion)',
    url: 'https://aiakari.tech',
    tagline: '60fps VRM avatar with full-duplex voice AI',
    description:
      'Combines Three.js VRM rendering, live Whisper ASR, multi-provider LLMs, and FFT-driven facial blendshapes over full-duplex WebSockets.',
    tags: ['Three.js', 'VRM', 'WebSockets', 'Whisper', 'TTS'],
  },
  {
    slug: 'opengathertown',
    name: 'openGatherTown',
    url: 'https://github.com/Lakshyakumar266/openGatherTown',
    tagline: 'Spatial proximity virtual world exploration',
    description:
      'Open experimentation with 2D spatial rooms, real-time multiplayer presence, and WebRTC proximity audio/video sessions.',
    tags: ['WebRTC', 'Spatial Web', 'Multiplayer', 'TypeScript'],
  },
  {
    slug: 'gpt-sovits-fork',
    name: 'GPT-SoVITS Voice Cloning Fork',
    url: 'https://github.com/Lakshyakumar266/GPT-SoVITS-fork',
    tagline: 'Few-shot neural TTS & custom voice synthesis',
    description:
      'Exploring 1-minute reference audio voice cloning and low-latency expressive speech synthesis for interactive AI agents.',
    tags: ['PyTorch', 'TTS', 'Voice AI', 'Python'],
  },
  {
    slug: 'podacity',
    name: 'Podacity',
    url: 'https://github.com/Lakshyakumar266/Podacity',
    tagline: 'Flask podcast discovery & streaming platform',
    description:
      'Web-based podcast engine to discover, index, search, and stream audio shows with clean metadata indexing.',
    tags: ['Python', 'Flask', 'Audio Streaming'],
  },
  {
    slug: 'bloodnet',
    name: 'BloodNet',
    url: 'https://github.com/Lakshyakumar266/BloodNet',
    tagline: 'Emergency donor matching prototype',
    description:
      'Rapid coordination prototype connecting blood donors and requests cleanly with low-friction lookup.',
    tags: ['Full-Stack', 'Civic Tech'],
  },
  {
    slug: 'pixal3d-colab',
    name: 'Pixal3D Colab Notebook',
    url: 'https://github.com/Lakshyakumar266/Pixal3D-colab-notebook',
    tagline: '3D generation experiments in Google Colab',
    description:
      'Reproducible notebook workflows exploring neural 3D reconstruction and asset generation.',
    tags: ['3D ML', 'Python', 'Colab'],
  },
];

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function truncateMeta(text: string, maxLength: number): string {
  const normalized = text.trim().replace(/\s+/g, ' ');
  if (normalized.length <= maxLength) return normalized;
  const slice = normalized.slice(0, Math.max(0, maxLength - 1));
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[.,;:!?-]+$/, '')}…`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  type?: 'website' | 'profile';
}): Metadata {
  const fullTitle = `${title} | ${PERSON.name}`;
  const ogImage = absoluteUrl('/og-image.png');
  const twitterImage = absoluteUrl('/og-image.png');
  const metaDescription = truncateMeta(description, 155);
  const socialDescription = truncateMeta(description, 125);

  return {
    title,
    description: metaDescription,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: socialDescription,
      url: path,
      siteName: PERSON.name,
      locale: 'en_US',
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: socialDescription,
      creator: '@lakshyakumar266',
      site: '@lakshyakumar266',
      images: [twitterImage],
    },
  };
}

export function buildRootJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#hermesworkspace`,
        name: PERSON.organization.name,
        url: PERSON.organization.url,
        description: PERSON.organization.description,
        founder: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PERSON.name,
        givenName: PERSON.givenName,
        familyName: PERSON.familyName,
        alternateName: [...PERSON.alternateNames],
        description: PERSON.shortBio,
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        image: {
          '@type': 'ImageObject',
          url: PERSON.avatarUrl,
        },
        jobTitle: PERSON.jobTitle,
        worksFor: { '@id': `${SITE_URL}/#hermesworkspace` },
        homeLocation: {
          '@type': 'Place',
          name: `${PERSON.location.city}, ${PERSON.location.region}, ${PERSON.location.country}`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: PERSON.location.city,
            addressRegion: PERSON.location.region,
            addressCountry: PERSON.location.countryCode,
          },
        },
        knowsAbout: [...PERSON.knowsAbout],
        sameAs: [...PERSON.sameAs],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${PERSON.name} — System Architect & Full-Stack Developer`,
        alternateName: ['Lakshya', 'Lakxhya', 'lakxhya.in'],
        description: PERSON.shortBio,
        inLanguage: 'en-US',
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        about: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };
}

export function buildProjectsItemList(
  projects: readonly ProjectEntry[] = PROJECTS,
) {
  return {
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#featured-work`,
    name: 'Featured Systems & Projects by Lakshya Kumar',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': project.repoUrl ? 'SoftwareSourceCode' : 'SoftwareApplication',
        name: project.title,
        description: project.description,
        url:
          project.liveUrl ||
          project.repoUrl ||
          absoluteUrl(`/work#${project.slug}`),
        ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
        applicationCategory: project.category,
        programmingLanguage: project.stack,
        author: { '@id': `${SITE_URL}/#person` },
      },
    })),
  };
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PERSON.name} | System Architect, Full-Stack Developer & CTO`,
        description: PERSON.shortBio,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        dateCreated: '2026-01-01',
        dateModified: '2026-12-12',
      },
      buildProjectsItemList(PROJECTS.filter((p) => p.projectKind === 'main')),
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildWorkJsonLd(projects: readonly ProjectEntry[] = PROJECTS) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Proof of Work', path: '/work' },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl('/work')}#webpage`,
        url: absoluteUrl('/work'),
        name: 'Proof of Work | Lakshya Kumar',
        description:
          'Production systems, client work, and engineering builds by Lakshya Kumar.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        mainEntity: { '@id': `${SITE_URL}/#featured-work` },
      },
      buildProjectsItemList(projects),
    ],
  };
}

export function buildBlogJsonLd(
  posts: readonly BlogPostEntry[] = DUMMY_BLOG_POSTS,
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
      {
        '@type': 'Blog',
        '@id': `${absoluteUrl('/blog')}#blog`,
        url: absoluteUrl('/blog'),
        name: 'Blog | Lakshya Kumar',
        description:
          'Writing and engineering notes by Lakshya Kumar on distributed systems, WebRTC infrastructure, and AI products.',
        author: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        blogPost: posts
          .filter((p) => !p.isDummy)
          .map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            description: post.excerpt,
            image: resolvePostOgImage(post.thumbnailUrl),
            url: absoluteUrl(`/blog/${post.slug}`),
            author: { '@id': `${SITE_URL}/#person` },
          })),
      },
    ],
  };
}

export function buildBlogPostJsonLd(post: BlogPostEntry) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
      {
        '@type': 'BlogPosting',
        '@id': `${absoluteUrl(`/blog/${post.slug}`)}#article`,
        headline: post.title,
        description: post.excerpt,
        image: resolvePostOgImage(post.thumbnailUrl),
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        url: absoluteUrl(`/blog/${post.slug}`),
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        keywords: post.tags,
      },
    ],
  };
}

export function buildResumeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Resume', path: '/resume' },
      ]),
      {
        '@type': 'ProfilePage',
        '@id': `${absoluteUrl('/resume')}#resume`,
        url: absoluteUrl('/resume'),
        name: 'Resume | Lakshya Kumar',
        description:
          'Resume of Lakshya Kumar — System Architect, Full-Stack Developer, and Co-Founder & CTO at HermesWorkspace.',
        mainEntity: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ],
  };
}

export function buildExperimentalJsonLd(
  experiments: readonly ExperimentEntry[] = EXPERIMENTS,
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Experimental', path: '/experimental' },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl('/experimental')}#webpage`,
        url: absoluteUrl('/experimental'),
        name: 'Experimental | Lakshya Kumar',
        description:
          'Open-source experiments, voice AI prototypes, and spatial web builds by Lakshya Kumar.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        author: { '@id': `${SITE_URL}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: experiments.map((exp, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'SoftwareSourceCode',
              name: exp.name,
              description: exp.description,
              url: exp.url,
              author: { '@id': `${SITE_URL}/#person` },
            },
          })),
        },
      },
    ],
  };
}
