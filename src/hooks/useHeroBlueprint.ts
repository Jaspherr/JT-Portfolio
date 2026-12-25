import { useEffect, type RefObject } from "react";

import { prefersReducedMotion } from "@/lib/motion";

const LENS_SIZE = 0.38;
const FOLLOW = 0.2;
const DRAIN_DISTANCE = 0.6;

export function useHeroBlueprint(nameRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const name = nameRef.current;
    const built = name?.querySelector<HTMLElement>(".hero-name-letters");
    const blueprint = name?.querySelector<HTMLElement>(".hero-blueprint");

    if (!name || !built || !blueprint) return;

    const reduced = prefersReducedMotion();
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const context = document.createElement("canvas").getContext("2d");
    const set = (key: string, value: string) => name.style.setProperty(key, value);

    const measure = () => {
      const first = built.firstElementChild as HTMLElement | null;
      if (!context || !first) return;

      const style = getComputedStyle(first);
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

      const metrics = context.measureText("H");
      const probe = document.createElement("span");
      probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
      first.append(probe);
      const baseline = probe.getBoundingClientRect().top - name.getBoundingClientRect().top;
      probe.remove();
      const capHeight = metrics.actualBoundingBoxAscent;

      set("--bp-base", `${baseline.toFixed(1)}px`);
      set("--bp-cap", `${(baseline - capHeight).toFixed(1)}px`);

      // Where "I'M" draws its baseline inside its own box, so CSS can stand it
      // on the cap-height guide whatever the serif's metrics.
      const im = name.querySelector<HTMLElement>(".hero-im");
      if (im) {
        const imProbe = probe.cloneNode() as HTMLElement;
        im.append(imProbe);
        const imBaseline = imProbe.getBoundingClientRect().top - im.getBoundingClientRect().top;
        imProbe.remove();
        set("--im-baseline", `${imBaseline.toFixed(1)}px`);
      }

      const capLabel = blueprint.querySelector(".hero-bp-cap em");
      const baseLabel = blueprint.querySelector(".hero-bp-base em");
      if (capLabel) capLabel.textContent = `Cap height · ${Math.round(capHeight)} px`;
      if (baseLabel) baseLabel.textContent = `Baseline · Anton ${Math.round(parseFloat(style.fontSize))} px`;

      const builtLetters = [...built.children] as HTMLElement[];
      blueprint.querySelectorAll<HTMLElement>(".hero-bp-letter").forEach((letter, index) => {
        const width = builtLetters[index]?.getBoundingClientRect().width ?? 0;
        letter.dataset.w = String(Math.round(width));
      });
    };

    const lens = { x: 0, y: 0, r: 0, tx: 0, ty: 0, tr: 0 };
    let lensFrame = 0;

    const drawLens = () => {
      set("--lx", `${lens.x.toFixed(1)}px`);
      set("--ly", `${lens.y.toFixed(1)}px`);
      set("--lr", `${Math.max(lens.r, 0).toFixed(1)}px`);
      set("--lo", Math.min(lens.r / 24, 1).toFixed(3));
    };

    const stepLens = () => {
      const ease = reduced ? 1 : FOLLOW;
      lens.x += (lens.tx - lens.x) * ease;
      lens.y += (lens.ty - lens.y) * ease;
      lens.r += (lens.tr - lens.r) * ease;
      drawLens();

      const settled =
        Math.abs(lens.tx - lens.x) < 0.2 &&
        Math.abs(lens.ty - lens.y) < 0.2 &&
        Math.abs(lens.tr - lens.r) < 0.2;

      lensFrame = settled ? 0 : window.requestAnimationFrame(stepLens);
    };

    const runLens = () => {
      if (!lensFrame) lensFrame = window.requestAnimationFrame(stepLens);
    };

    const onMove = (event: PointerEvent) => {
      const box = name.getBoundingClientRect();
      lens.tx = event.clientX - box.left;
      lens.ty = event.clientY - box.top;
      lens.tr = parseFloat(getComputedStyle(name).fontSize) * LENS_SIZE;

      if (lens.r < 1) {
        lens.x = lens.tx;
        lens.y = lens.ty;
      }

      runLens();
    };

    const onLeave = () => {
      lens.tr = 0;
      runLens();
    };

    let drainFrame = 0;

    const drain = () => {
      const progress = Math.min(window.scrollY / (window.innerHeight * DRAIN_DISTANCE), 1);
      const amount = progress * progress;
      const width = built.getBoundingClientRect().width;
      const bleed = (blueprint.getBoundingClientRect().width - width) / 2;

      set("--drain", amount.toFixed(4));
      set("--bp-stop", amount > 0 ? `${(bleed + width * (1 - amount)).toFixed(1)}px` : "99999px");
    };

    const onScroll = () => {
      if (drainFrame) return;

      drainFrame = window.requestAnimationFrame(() => {
        drainFrame = 0;
        drain();
      });
    };

    const onResize = () => {
      measure();
      if (!reduced) onScroll();
    };

    drawLens();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", onResize);

    if (canHover) {
      name.addEventListener("pointermove", onMove);
      name.addEventListener("pointerleave", onLeave);
    }

    if (!reduced) {
      drain();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      window.cancelAnimationFrame(lensFrame);
      window.cancelAnimationFrame(drainFrame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      name.removeEventListener("pointermove", onMove);
      name.removeEventListener("pointerleave", onLeave);
    };
  }, [nameRef]);
}