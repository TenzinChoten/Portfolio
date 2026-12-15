import { ANALYTICS_EVENTS } from '../utils/analytics'

export const PROJECTS = {
  title: 'Projects',
  // [Reason] Headline reflects web, mobile, desktop, and API work across the listed projects.
  headline:
    'Full-stack work end to end — APIs and databases, Next.js and React, iOS and Electron, payments, and deployment.',
  items: [
    {
      id: 'captionovo',
      title: 'Captionovo',
      description:
        'Built Captionovo end to end for Tibetan creators: an Electron + React desktop app that turns video into timed Tibetan and English captions, a full review editor, and export to SRT, FCPXML, overlay ProRes, and burned-in MP4 — with optional correction data for future model training. Shipped a zero-dependency static site on Vercel (pricing, account, Razorpay policy pages) that talks only to CaptionServer on Render — a Node backend on Supabase Postgres that holds all service keys, Supabase Auth sign-up, plan minute limits, per-account rate limits, Razorpay billing, and request forwarding so neither the site nor the app stores secrets.',
      tags: [
        'Electron',
        'React',
        'TypeScript',
        'Node.js',
        'Supabase',
        'ffmpeg',
        'Razorpay',
        'Rate Limiting',
        'REST API',
      ],
      links: [
        {
          label: 'Website',
          href: 'https://captionovo.com',
          analyticsEvent: ANALYTICS_EVENTS.projectCaptionStudio,
        },
        {
          label: 'GitHub',
          href: 'https://github.com/TenzinChoten/Caption-Studio-App',
          analyticsEvent: ANALYTICS_EVENTS.projectCaptionStudioApp,
        },
      ],
    },
    {
      id: 'khorlo',
      title: 'Khorlo',
      description:
        'Built a full-stack creator platform empowering the next generation of independent creators to turn their genuine passions into something real. Developed a complete payment system for creator monetization, secure authentication and login flows, and a modern, responsive user experience designed to help creators launch, grow, and sustain their work independently.',
      tags: [
        'Next.js',
        'Authentication',
        'Payment Integration',
        'Creator Economy',
        'Full Stack',
        'REST API',
        'Database Design',
      ],
      href: 'https://khorlo.vercel.app/',
      analyticsEvent: ANALYTICS_EVENTS.projectKhorlo,
    },
    {
      id: 'camyy',
      title: 'Camyy',
      description:
        'Built and shipped Camyy, a film-style retro camera app for iPhone in Swift, live on the App Store with vintage digicam, film, instant, and disposable looks, grain, vignette, frames, date stamps, and double exposure — photos stay on the device. Also built the companion site and in-browser vintage photo booth on Next.js: WebGL filters, four-frame strips, a Supabase waitlist and feedback board, and Vercel Web Analytics.',
      tags: [
        'Swift',
        'iOS',
        'App Store',
        'Next.js',
        'TypeScript',
        'WebGL',
        'Supabase',
        'Vercel Analytics',
        'Privacy-First',
      ],
      links: [
        {
          label: 'View Project',
          href: 'https://camy-web.vercel.app/',
          analyticsEvent: ANALYTICS_EVENTS.projectCamyy,
        },
        {
          label: 'App Store',
          href: 'https://apps.apple.com/app/camyy/id6836662562',
          analyticsEvent: ANALYTICS_EVENTS.projectCamyyAppStore,
        },
      ],
    },
    {
      id: 'kokoro-tts',
      title: 'Kokoro TTS',
      description:
        'Built a self-hosted text-to-speech web app that runs entirely on your machine with no API keys or cloud dependency, powered by the open-source Kokoro-82M model. Shipped a FastAPI backend with a REST TTS engine, voice browser with preview caching, MP3/WAV export, and Swagger docs; paired with a Next.js frontend offering a full audio player, generation history, and CPU/CUDA/Apple Silicon support. Docker Compose included for local CPU deployments — designed as a standalone narration module for a future manga-to-video pipeline.',
      tags: [
        'Next.js',
        'TypeScript',
        'FastAPI',
        'Python',
        'Kokoro-82M',
        'PyTorch',
        'REST API',
        'Local-First',
      ],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/TenzinChoten/TTS',
          analyticsEvent: ANALYTICS_EVENTS.projectTts,
        },
      ],
    },
    {
      id: 'pecha-stt',
      title: 'Pecha STT Tool',
      description:
        'Worked on Monlam’s OpenPecha web app for collecting and managing Speech-to-Text data for Tibetan language processing at scale—transcription task assignment, multi-role review workflows (transcribers, reviewers, final reviewers), IST-aligned reporting with CER quality metrics, and automated payment cycles by department and group. Integrated Google OAuth sign-in for secure access and improved front-end performance to make day-to-day transcription workflows faster across the platform.',
      tags: [
        'Next.js',
        'TypeScript',
        'Prisma',
        'PostgreSQL',
        'Google OAuth',
        'REST API',
        'Workflow Automation',
        'Reporting Systems',
      ],
      href: null,
    },
    {
      id: 'tlcm',
      title: 'TLCM (Tibetan Library & Catalogue Management)',
      description:
        'At Monlam, worked on a full-stack digital library and catalogue management platform for Tibetan library resources, book cataloguing, lending workflows, and user activity. Migrated the backend from Django to Laravel per client requirements, and implemented advanced lending systems, real-time notifications, and N+1 query optimizations across relational data flows. Contributed to scalable admin workflows and modern frontend interactions for library inventory, users, and borrowing in a production-oriented environment.',
      tags: [
        'PostgreSQL',
        'Laravel',
        'Filament',
        'React',
        'REST API',
        'Database Optimization',
        'N+1 Query Optimization',
        'Notification Systems',
        'Library Management Systems',
        'Backend Migration',
        'Authentication Systems',
        'Database Design',
      ],
      href: null,
    },
    {
      id: 'apex-gym',
      title: 'Apex Gym',
      description:
        'At Monlam, built a complete digital gym membership platform focused on seamless online enrollment, subscription management, and member experience. Developed a scalable full stack system with secure authentication, recurring membership workflows, digital agreements, and personalized member dashboards. Designed and implemented a decoupled architecture using Next.js and Laravel to deliver fast performance, scalable APIs, and smooth user interactions across the platform.',
      tags: [
        'Next.js',
        'Laravel',
        'REST API',
        'Subscription Systems',
        'Database Architecture',
        'SSR',
        'Authentication',
      ],
      href: null,
    },
  ],
}
