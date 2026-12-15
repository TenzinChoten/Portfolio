export const ANALYTICS_EVENTS = {
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  contact: 'Contact',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  email: 'Email',
  // [Reason] Per-project Umami events so outbound “View Project” clicks are attributable in analytics.
  projectKhorlo: 'Project: Khorlo',
  projectCamyy: 'Project: Camyy',
  projectCamyyAppStore: 'Project: Camyy App Store',
  projectTts: 'Project: Kokoro TTS',
  // [Reason] Umami events for Captionovo website and app repo outbound links.
  projectCaptionStudio: 'Project: Captionovo',
  projectCaptionStudioApp: 'Project: Captionovo GitHub',
}

export function umamiEventProps(eventName) {
  if (!eventName) return {}
  return { 'data-umami-event': eventName }
}
