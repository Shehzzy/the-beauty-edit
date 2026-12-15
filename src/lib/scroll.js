/** Smoothly scroll to a section by id (honours scroll-padding-top in CSS). */
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  // Keep the URL in sync without jumping
  history.replaceState(null, '', `#${id}`);
}
