import { flushSync } from "react-dom";

import { prefersReducedMotion } from "@/lib/motion";
import { getTheme, setTheme, type Theme } from "@/lib/theme";

const OVERSCAN = 64;

let circle: CSSStyleSheet | null = null;
let latest = 0;
let pending: Theme | null = null;
let running: ViewTransition | null = null;

function swapTheme(theme: Theme) {
  const before = new Set(document.getAnimations());

  flushSync(() => setTheme(theme));

  for (let pass = 0; pass < 4; pass += 1) {
    const started = document
      .getAnimations()
      .filter((item) => item instanceof CSSTransition && !before.has(item));

    if (!started.length) return;

    started.forEach((item) => item.cancel());
  }
}

function setCircle(x: number, y: number, radius: number) {
  if (!circle) {
    circle = new CSSStyleSheet();
    document.adoptedStyleSheets.push(circle);
  }

  circle.replaceSync(
    `::view-transition-new(root) { --reveal-x: ${x}px; --reveal-y: ${y}px; --reveal-radius: ${radius}px; }`,
  );
}

function passClickThrough(event: MouseEvent) {
  if (event.target !== document.documentElement) return;

  running?.skipTransition();
  document
    .elementFromPoint(event.clientX, event.clientY)
    ?.closest<HTMLElement>("a, button")
    ?.click();
}

export function toggleTheme(origin: Element) {
  const next: Theme = (pending ?? getTheme()) === "dark" ? "light" : "dark";
  const id = ++latest;
  const root = document.documentElement;

  if (
    typeof document.startViewTransition !== "function" ||
    prefersReducedMotion()
  ) {
    pending = null;
    setTheme(next);
    return;
  }

  const { left, top, width, height } = origin.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius =
    Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    ) + OVERSCAN;

  running?.skipTransition();

  setCircle(x, y, radius);
  root.dataset.themeReveal = "";
  window.addEventListener("click", passClickThrough);
  pending = next;

  const transition = document.startViewTransition(() => {
    swapTheme(next);

    if (id === latest) pending = null;
  });

  running = transition;

  transition.ready.catch(() => {});

  void transition.finished.finally(() => {
    if (id !== latest) return;

    running = null;
    window.removeEventListener("click", passClickThrough);
    delete root.dataset.themeReveal;
  });
}