import { prefersReducedMotion } from "@/lib/motion";

const MAX_AGE = 1500;
const MAX_HOLD = 160;
const STEADY_GAP = 25;
const STEADY_FRAMES = 2;
const TRAVEL = { duration: 520, easing: "cubic-bezier(.22, 1, .36, 1)" };

export const HERO_SIZES =
  "(max-width: 480px) 88vw, (max-width: 800px) 90vw, 1120px";

type Box = { left: number; top: number; width: number };

type Origin = {
  time: number;
  title: Box & { fontSize: number; lineHeight: number };
  media: Box;
};

let origin: Origin | null = null;

function textSize(element: Element) {
  const style = getComputedStyle(element);
  const fontSize = parseFloat(style.fontSize);

  return { fontSize, lineHeight: parseFloat(style.lineHeight) || fontSize };
}

export function isProjectTransition() {
  return origin !== null && performance.now() - origin.time < MAX_AGE;
}

export function startProjectTransition(card: Element, navigate: () => void) {
  const title = card.querySelector("h3");
  const media = card.querySelector(".project-visual-frame");

  origin = null;

  if (title && media && !prefersReducedMotion()) {
    const { left, top, width } = title.getBoundingClientRect();

    origin = {
      time: performance.now(),
      title: { left, top, width, ...textSize(title) },
      media: media.getBoundingClientRect(),
    };
  }

  navigate();
}

function whenSteady(play: () => void) {
  const start = performance.now();
  let last = start;
  let steady = 0;
  let frame = requestAnimationFrame(function check() {
    const now = performance.now();

    steady = now - last < STEADY_GAP ? steady + 1 : 0;
    last = now;

    if (steady >= STEADY_FRAMES || now - start > MAX_HOLD) play();
    else frame = requestAnimationFrame(check);
  });

  return () => cancelAnimationFrame(frame);
}

/* Moves the case study's title and preview from where they sat on the card.
   Transform and opacity only, so it stays smooth without a GPU. */
export function playProjectTransition(page: Element) {
  const title = page.querySelector(".case-heading h1");
  const media = page.querySelector(".case-hero-showcase");

  if (!origin || !isProjectTransition() || !title || !media) return;

  // The route resets the scroll after this runs, so measure from the page top.
  const travel = (from: Box, element: Element, scale: number, offset = 0) => {
    const to = element.getBoundingClientRect();
    const x = from.left - to.left;
    const y = from.top + offset - (to.top + window.scrollY);

    return {
      transformOrigin: "0 0",
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
    };
  };

  const text = textSize(title);
  const titleScale = origin.title.fontSize / text.fontSize;
  const titleOffset =
    (origin.title.lineHeight - text.lineHeight * titleScale) / 2;
  const mediaScale =
    origin.media.width / media.getBoundingClientRect().width;

  const animations = [
    title.animate(
      [
        travel(origin.title, title, titleScale, titleOffset),
        { transformOrigin: "0 0", transform: "none" },
      ],
      { ...TRAVEL, fill: "backwards" },
    ),
    media.animate(
      [
        travel(origin.media, media, mediaScale),
        { transformOrigin: "0 0", transform: "none" },
      ],
      { ...TRAVEL, fill: "backwards" },
    ),
    media.animate([{ opacity: 0.01 }, { opacity: 1 }], {
      duration: 240,
      easing: "ease-out",
      fill: "backwards",
    }),
  ];

  animations.forEach((animation) => animation.pause());

  const cancelWait = whenSteady(() =>
    animations.forEach((animation) => animation.play()),
  );

  return () => {
    cancelWait();
    animations.forEach((animation) => animation.cancel());
  };
}
