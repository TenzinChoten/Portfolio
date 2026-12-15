import { ANALYTICS_EVENTS } from '../utils/analytics'

export const HERO = {
  status: 'OPEN TO OPPORTUNITIES',
  headline: {
    line1: 'Building bridges',
    line2Prefix: 'between ',
    highlight: 'ideas',
    line3: 'technology',
  },
  // [Reason] Hero copy matches the project mix: web, iOS, desktop, and full-stack backends.
  description:
    'Software Engineer building full-stack products — Next.js and React sites, Swift on iOS, Electron desktop apps, and APIs with auth, payments, and deployment. Clean design, solid architecture, shipped work.',
  ctas: [
    {
      id: 'contact',
      label: 'Get In Touch',
      href: '#contact',
      variant: 'primary',
      showArrow: true,
      analyticsEvent: ANALYTICS_EVENTS.contact,
    },
    {
      id: 'about',
      label: 'About Me',
      href: '#about',
      variant: 'secondary',
      analyticsEvent: ANALYTICS_EVENTS.about,
    },
  ],
}
