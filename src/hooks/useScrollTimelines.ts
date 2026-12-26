import { useLayoutEffect } from "react";

import { prefersReducedMotion, supportsScrollTimelines } from "@/lib/motion";
import { playOnScroll, type TimelineSpec } from "@/lib/scroll-timeline";

export function useScrollTimelines(
  timelines: TimelineSpec[],
  fallback?: TimelineSpec[],
) {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    return playOnScroll(
      fallback && !supportsScrollTimelines()
        ? [...timelines, ...fallback]
        : timelines,
    );
  }, [timelines, fallback]);
}
