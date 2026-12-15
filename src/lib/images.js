/**
 * Image helpers. Photos are served from the Unsplash CDN, which resizes and
 * converts to WebP/AVIF on the fly (auto=format). We request only the widths
 * we need and let the browser choose via srcSet/sizes.
 *
 * To use your own photography, replace the ids in src/data/content.js with
 * full URLs (or local imports) — `unsplash()` passes full URLs through untouched.
 */
const BASE = 'https://images.unsplash.com/';

export function unsplash(id, width = 1200, quality = 70) {
  if (id.startsWith('http') || id.startsWith('/')) return id;
  return `${BASE}${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function unsplashSrcSet(id, widths = [480, 800, 1200, 1600]) {
  if (id.startsWith('http') || id.startsWith('/')) return undefined;
  return widths.map((w) => `${unsplash(id, w)} ${w}w`).join(', ');
}
