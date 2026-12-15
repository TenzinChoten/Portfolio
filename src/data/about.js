export const ABOUT = {
  label: 'Who I Am',
  title: 'About Me',
  headline:
    'I’m a Full Stack Developer and Assistant System Engineer who builds complete products — web apps, iOS and desktop clients, APIs, and the infrastructure behind them. I care about clear architecture, secure auth and billing, and tools that hold up in production.',
  paragraphs: [
    'At Tata Consultancy Services I supported enterprise systems and infrastructure. At Monlam Tibetan IT Research Center I shipped full-stack platforms — library catalogue and lending (TLCM), gym memberships (Apex Gym), and the Pecha STT workflow tool for Tibetan speech data — including a Django-to-Laravel backend migration, store releases, and day-to-day API and frontend work.',
    'On my own I’ve built and shipped products end to end: Captionovo (Electron desktop app, Vercel site, and a Node API on Supabase with plans, rate limits, and Razorpay), Camyy on the App Store with a Next.js companion site, Khorlo as a creator monetization platform, and Kokoro TTS as a local-first FastAPI + Next.js stack. That range — React and TypeScript, Swift, Node and Python, PostgreSQL and Supabase, payments and media pipelines — is the work I put on this site.',
    'I’m especially drawn to creator tools and Tibetan-language products, but the through-line is the same: own the stack from database and REST APIs through UI, deployment, and the details that keep usage fair and secure for real users.',
  ],
  // [Reason] Skills reflect stacks and themes shown in the Projects section, not a generic résumé list.
  skills: [
    'Next.js, React & TypeScript',
    'Electron & desktop applications',
    'Swift, iOS & App Store releases',
    'Node.js & Python (FastAPI) APIs',
    'Laravel, Django & REST architecture',
    'PostgreSQL, Prisma & Supabase',
    'Authentication, OAuth & rate limiting',
    'Payments & subscriptions (Razorpay)',
    'ffmpeg, media export & WebGL',
    'Vercel, Render & production deployment',
  ],
  highlights: [
    {
      id: 'end-to-end',
      icon: '⚡',
      title: 'End-to-End Products',
      description:
        'Website, client app, and backend in one flow — for example Captionovo’s desktop editor, marketing site, and caption server sharing auth, plans, and billing.',
    },
    {
      id: 'backend',
      icon: '🛠',
      title: 'APIs & Backend Design',
      description:
        'REST APIs, plan and usage limits, request forwarding, database modeling, migrations, and optimizations like N+1 fixes on systems such as TLCM and Apex Gym.',
    },
    {
      id: 'web-mobile',
      icon: '📱',
      title: 'Web, Mobile & Desktop',
      description:
        'Next.js and React on the web, Swift on iOS (Camyy), Electron for desktop (Captionovo), with consistent integration to the same backends and auth.',
    },
    {
      id: 'builder',
      icon: '🚀',
      title: 'Ship & Iterate',
      description:
        'From Kokoro TTS and Khorlo to policy-ready checkout pages and App Store builds — I focus on shipping, then hardening what real users touch.',
    },
  ],
}