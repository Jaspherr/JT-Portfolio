export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Runs a callback once frames arrive on time, or after `hold` milliseconds. */
export function whenSteady(run: () => void, hold = 160) {
  const start = performance.now();
  let last = start;
  let previous = 0;
  let steady = 0;
  let frame = requestAnimationFrame(function check() {
    const now = performance.now();
    const gap = now - last;

    // A screen saving power shows 30 frames a second, and can be steady too.
    steady = gap < 25 || (gap < 40 && Math.abs(gap - previous) < 4) ? steady + 1 : 0;
    previous = gap;
    last = now;

    if (steady >= 2 || now - start > hold) run();
    else frame = requestAnimationFrame(check);
  });

  return () => cancelAnimationFrame(frame);
}

const INPUT = ["pointermove", "wheel", "scroll", "touchmove", "keydown"];
const PAUSE = 400;

const chores: (() => void)[] = [];
let pause = 0;

function rest() {
  window.clearTimeout(pause);
  pause = window.setTimeout(doNext, PAUSE);
}

function doNext() {
  if (document.documentElement.dataset.opening !== undefined) {
    rest();
    return;
  }

  chores.shift()?.();

  if (chores.length) rest();
  else INPUT.forEach((name) => window.removeEventListener(name, rest, true));
}

/* Runs callbacks one at a time, after the opening and while nobody is moving
   the pointer, scrolling or typing. */
export function whenQuiet(chore: () => void) {
  if (!chores.length) {
    INPUT.forEach((name) =>
      window.addEventListener(name, rest, { capture: true, passive: true }),
    );
  }

  chores.push(chore);
  rest();

  return () => {
    const place = chores.indexOf(chore);

    if (place >= 0) chores.splice(place, 1);
  };
}

export function supportsScrollTimelines() {
  return CSS.supports("animation-timeline: view()");
}