export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function supportsScrollTimelines() {
  return CSS.supports("animation-timeline: view()");
}