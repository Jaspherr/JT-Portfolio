import { useLayoutEffect } from "react";

import { prefersReducedMotion } from "@/lib/motion";

const SELECTOR = "[data-draft]";

function finish(element: HTMLElement) {
  if (element.dataset.draft === "frame") {
    const label = element.querySelector(".draft-spec b");
    const { width, height } = element.getBoundingClientRect();
    if (label) label.textContent = `${Math.round(width)} × ${Math.round(height)}`;
  }

  element.dataset.drafted = "";
}

export function useDraftOnView() {
  useLayoutEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));

    if (!elements.length) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      elements.forEach(finish);
      return;
    }

    const root = document.documentElement;
    const frames = elements.filter(({ dataset }) => dataset.draft === "frame");

    root.classList.add("motion-draft");
    frames.forEach(({ dataset }) => (dataset.drafting = ""));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          finish(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.classList.remove("motion-draft");
      frames.forEach(({ dataset }) => delete dataset.drafting);
    };
  }, []);
}