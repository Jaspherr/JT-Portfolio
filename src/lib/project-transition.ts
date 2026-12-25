import { prefersReducedMotion } from "@/lib/motion";

const TIMEOUT = 800;

let arrive: (() => void) | null = null;

export function isProjectTransition() {
  return arrive !== null;
}

export function finishProjectTransition() {
  arrive?.();
}

export function startProjectTransition(card: Element, navigate: () => void) {
  if (
    typeof document.startViewTransition !== "function" ||
    prefersReducedMotion()
  ) {
    navigate();
    return;
  }

  const root = document.documentElement;
  const named = [
    card.querySelector<HTMLElement>("h3"),
    card.querySelector<HTMLElement>(".project-visual-frame"),
  ];

  named[0]?.style.setProperty("view-transition-name", "project-title");
  named[1]?.style.setProperty("view-transition-name", "project-media");
  root.dataset.projectTransition = "";

  const transition = document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        arrive = resolve;
        window.setTimeout(resolve, TIMEOUT);
        navigate();
      }),
  );

  transition.ready.catch(() => {});

  void transition.finished.finally(() => {
    arrive = null;
    delete root.dataset.projectTransition;
    named.forEach((element) =>
      element?.style.removeProperty("view-transition-name"),
    );
  });
}
