import { useLayoutEffect, useRef } from "react";

import { projectLayers, projectTimelines } from "@/data/scrollTimelines";
import { createHorizontalScroll } from "@/lib/horizontal-scroll";
import { prefersReducedMotion } from "@/lib/motion";
import { playOnScroll } from "@/lib/scroll-timeline";

// Keep in sync with the media query in projects-horizontal.css.
const HORIZONTAL =
  "(min-width: 1101px) and (min-height: 600px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";

export function useProjectShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;

    if (!section || !pin || !track) return;

    const media = window.matchMedia(HORIZONTAL);
    let horizontal: ReturnType<typeof createHorizontalScroll> | null = null;
    let stopTimelines: (() => void) | undefined;

    const start = () => {
      if (media.matches) {
        horizontal = createHorizontalScroll({
          section,
          pin,
          track,
          panels: ".projects-heading, .project-case",
          layers: projectLayers,
        });
      } else if (!prefersReducedMotion()) {
        stopTimelines = playOnScroll(projectTimelines, section);
      }
    };

    const stop = () => {
      horizontal?.destroy();
      horizontal = null;
      stopTimelines?.();
      stopTimelines = undefined;
    };

    const handleChange = () => {
      const current = horizontal?.current();

      stop();
      start();

      if (current && !media.matches) {
        current.scrollIntoView({ behavior: "instant" });
      }
    };

    start();
    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
      stop();
    };
  }, []);

  return { sectionRef, pinRef, trackRef };
}
