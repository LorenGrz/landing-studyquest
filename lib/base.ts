// GitHub Pages serves the site under /landing-studyquest (next.config.js basePath). Next only prefixes its own
// routes and assets, so every plain public/ path (kit files, screenshots, favicon) takes this prefix by hand.
export const base = process.env.GITHUB_ACTIONS ? '/landing-studyquest' : '';
