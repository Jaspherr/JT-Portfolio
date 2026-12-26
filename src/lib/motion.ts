export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Runs a callback once frames arrive on time, or after `hold` milliseconds. */
export function whenSteady(run: () => void, hold = 160) {
  const start = performance.now();
  let last = start;
  let steady = 0;
  let frame = requestAnimationFrame(function check() {
    const now = performance.now();

    steady = now - last < 25 ? steady + 1 : 0;
    last = now;

    if (steady >= 2 || now - start > hold) run();
    else frame = requestAnimationFrame(check);
  });

  return () => cancelAnimationFrame(frame);
}

export function supportsScrollTimelines() {
  return CSS.supports("animation-timeline: view()");
}