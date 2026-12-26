import { useLayoutEffect, useRef } from "react";

import { createTurningPicture } from "@/lib/turning-picture";

export function useTurningPicture() {
  const heroRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const strip = stripRef.current;
    const canvas = canvasRef.current;

    if (!hero || !strip || !canvas) return;

    try {
      return createTurningPicture({ hero, strip, canvas });
    } catch {
      // The print in the markup stays.
    }
  }, []);

  return { heroRef, stripRef, canvasRef };
}
