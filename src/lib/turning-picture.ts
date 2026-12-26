import { prefersReducedMotion, whenSteady } from "@/lib/motion";
import { letterStrip } from "@/lib/strip-letters";
import { subscribeToTheme } from "@/lib/theme";

type Elements = {
  hero: HTMLElement;
  strip: HTMLElement;
  canvas: HTMLCanvasElement;
};

type Shade = [at: number, alpha: number][];

type Face = { sheet: HTMLCanvasElement; tips: HTMLCanvasElement };

const MAX_PIXELS = 3840;
const LIFT = 0.021;
const LEAN = 0.38;

const OPEN_AT = 0.28;
const OPEN_HOLD = 600;

// Shares of the opening, which hero.css times.
const STACK_TIME = 0.22;
const SPREAD_TIME = 0.38;
const TURN_TIME = 0.34;
const SWING_LAG = 0.06;
const SWING_TIME = 0.55;
const STACK_WIDTH = 0.09;

const LOOK_TIME = 7;
const LOOK_FIRST = 6500;
const LOOK_EVERY = 15000;

const REACH = 60;
const TAP = 8;

// Keep the front in sync with the pleats in components/sections/hero.css.
const SHADES: Record<"front" | "left" | "right", Shade> = {
  front: [[0, 0.34], [0.32, 0.1], [0.75, 0.03], [1, 0.17]],
  left: [[0, 0.36], [1, 0.04]],
  right: [[0, 0.02], [1, 0.4]],
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const easeOut = (part: number) => 1 - (1 - part) ** 3;

const easeInOut = (part: number) =>
  part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2;

/* Swings a little past its place before it rests. */
const settle = (part: number) => 1 - (1 - part) ** 3 * Math.cos(part * 1.6 * Math.PI);

/* A picture printed three times on upright slats: Jaspher on the back, designer
   and engineer on either side of the slats. `eye` is where the viewer stands,
   from -1 at the far left to 1 at the far right. */
export function createTurningPicture({ hero, strip, canvas }: Elements) {
  const context = canvas.getContext("2d");

  if (!context) return () => {};

  const still = prefersReducedMotion();
  const clock = strip
    .querySelector(".hero-print")
    ?.getAnimations()
    .find((animation) => animation instanceof CSSAnimation);

  let density = 1;
  let scale = 1;
  let width = 0;
  let height = 0;
  let run = 1;
  let pitch = 0;
  let top = 0;
  let feet: number[] = [];
  let front: HTMLCanvasElement | null = null;
  let faces: Record<"left" | "right", Face> | null = null;

  let eye = 0;
  let speed = 0;
  let aim: number | null = null;
  let look: number | null = null;
  let drag: { x: number; eye: number } | null = null;

  let visible = true;
  let frame = 0;
  let last = 0;
  let lookTimer = 0;
  let releaseTimer = 0;

  const createSheet = (tall: number, alpha: boolean) => {
    const sheet = document.createElement("canvas").getContext("2d", { alpha })!;

    sheet.canvas.width = canvas.width;
    sheet.canvas.height = tall;
    return sheet;
  };

  const print = (word: string, paper: string, ink: string, shade: Shade) => {
    const sheet = createSheet(canvas.height - top * 2, false);
    const { height: tall } = sheet.canvas;
    const letters = letterStrip(word, width, height, feet.length - 1);

    sheet.fillStyle = paper;
    sheet.fillRect(0, 0, canvas.width, tall);

    sheet.save();
    sheet.scale(scale, scale);
    sheet.beginPath();
    sheet.rect(0, letters.top, width, letters.bottom - letters.top);
    sheet.clip();
    sheet.scale(letters.stretch, 1);
    sheet.lineWidth = letters.nib;
    sheet.strokeStyle = ink;
    sheet.stroke(new Path2D(letters.path));
    sheet.restore();

    feet.slice(1).forEach((end, index) => {
      const start = feet[index];
      const pleat = sheet.createLinearGradient(start, 0, end, 0);

      shade.forEach(([at, alpha]) => pleat.addColorStop(at, `rgba(24, 15, 9, ${alpha})`));
      sheet.fillStyle = pleat;
      sheet.fillRect(start, 0, end - start, tall);
    });

    return sheet.canvas;
  };

  /* The near edge of a slat is closer to the viewer, so it stands taller. The
     stretch is the same at every angle: it is drawn once here, and a frame only
     copies each slat at its current width. */
  const stand = (flat: HTMLCanvasElement, near: "start" | "end"): Face => {
    const sheet = createSheet(flat.height, false);
    const tips = createSheet(top * 2, true);
    const slices = top * 2;

    tips.drawImage(flat, 0, 0, flat.width, 1, 0, 0, flat.width, top * 2);
    tips.globalCompositeOperation = "destination-in";
    tips.beginPath();

    feet.slice(1).forEach((end, index) => {
      const start = feet[index];
      const tip = near === "end" ? end : start;
      let x = start;

      tips.moveTo(start + end - tip, top);
      tips.lineTo(tip, 0);
      tips.lineTo(tip, top * 2);
      tips.closePath();

      for (let slice = 1; slice <= slices; slice += 1) {
        const next = Math.round(start + ((end - start) * slice) / slices);
        const grow = (near === "end" ? slice - 0.5 : slices - slice + 0.5) / 2;

        if (next > x) {
          sheet.drawImage(
            flat,
            x, 0, next - x, flat.height,
            x, -grow, next - x, flat.height + grow * 2,
          );
        }

        x = next;
      }
    });

    tips.fill();

    return { sheet: sheet.canvas, tips: tips.canvas };
  };

  const measure = () => {
    if (!strip.clientWidth || !strip.clientHeight) return;

    const style = getComputedStyle(strip);
    const colour = (name: string) => style.getPropertyValue(`--strip-${name}`).trim();
    const slats = Number(style.getPropertyValue("--slats"));

    width = strip.clientWidth;
    height = strip.clientHeight;
    run = hero.offsetHeight;
    density = window.devicePixelRatio;
    scale = Math.min(density, 2, MAX_PIXELS / width);
    pitch = width / slats;
    top = Math.round(Math.max(height * LIFT, 5) * scale);
    feet = Array.from({ length: slats + 1 }, (_, index) => Math.round(index * pitch * scale));

    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale) + top * 2;
    canvas.style.top = `${-top / scale}px`;
    canvas.style.width = `${canvas.width / scale}px`;
    canvas.style.height = `${canvas.height / scale}px`;

    const light = colour("light");

    front = print("JASPHER", colour("paper"), colour("ink"), SHADES.front);
    faces = {
      left: stand(print("DESIGNER", colour("designer"), light, SHADES.left), "end"),
      right: stand(print("ENGINEER", colour("engineer"), light, SHADES.right), "start"),
    };
  };

  /* How much of the strip's opening has played, from 0 to 1. It follows the
     print's own animation, and stays at 1 when there is none. */
  const played = () => clock?.effect?.getComputedTiming().progress ?? 1;

  /* The strip opens from a closed stack in the middle: each slat turns to the
     front and pushes the ones beyond it outwards, then its sides swing back.
     Slats and folds are counted from the middle; at rest every value is 1. */
  const unfold = () => {
    const half = (feet.length - 1) / 2;
    const part = played();
    const stack = STACK_WIDTH * easeOut(clamp(part / STACK_TIME, 0, 1));
    const since = (place: number, lag: number, time: number) =>
      clamp((part - SPREAD_TIME * (1 - (1 - place / half) ** 0.625) - lag) / time, 0, 1);

    const spans = Array.from({ length: half }, (_, slat) =>
      stack + (1 - stack) * easeInOut(since(slat + 0.5, 0, TURN_TIME)),
    );
    const swings = Array.from({ length: half + 1 }, (_, fold) =>
      settle(since(fold, SWING_LAG, SWING_TIME)),
    );
    const gaps = [0];

    spans.forEach((span, slat) => gaps.push(gaps[slat] + 1 - span));

    return { half, spans, swings, gaps, rise: easeOut(clamp(part / SPREAD_TIME, 0, 1)) };
  };

  const draw = () => {
    if (!front || !faces) return;

    const { left, right } = faces;
    const tall = front.height;
    const foot = top + tall;
    const { half, spans, swings, gaps, rise } = unfold();
    const up = top * rise;
    const seat = 1 + Math.sign(eye) * Math.abs(eye) ** 1.12 * (1 + 1.04 / LEAN);
    const folds: number[] = [];
    const edges: number[] = [];

    feet.forEach((_, index) => {
      const place = Math.abs(index - half);
      const side = Math.sign(index - half);
      const x = (index - side * gaps[place]) * pitch;
      const rest = clamp((index / half - seat) * LEAN, -1, 1);
      const lean = clamp(rest * swings[place] + side * (1 - swings[place]), -1, 1);
      const span = spans[lean * side < 0 ? place - 1 : place] ?? 1;

      folds.push(Math.round(x * scale));
      edges.push(Math.round((x + lean * span * pitch) * scale));
    });

    const drawFace = ({ sheet, tips }: Face, slat: number, from: number, to: number) => {
      const start = feet[slat];
      const cell = feet[slat + 1] - start;
      const span = to - from;

      context.drawImage(sheet, start, 0, cell, tall, from, top, span, tall);
      context.drawImage(tips, start, 0, cell, top, from, top - up, span, up);
      context.drawImage(tips, start, top, cell, top, from, foot, span, up);
    };

    // Squeezed slats move too fast to need smoothing, and it is slow to draw.
    context.imageSmoothingEnabled = spans[spans.length - 1] === 1;
    context.clearRect(0, 0, canvas.width, top);
    context.clearRect(0, foot, canvas.width, top);

    for (let index = 0; index < feet.length - 1; index += 1) {
      const start = folds[index];
      const from = Math.max(start, edges[index]);
      const to = Math.min(folds[index + 1], edges[index + 1]);

      if (to > from) {
        const cell = (feet[index + 1] - feet[index]) / (folds[index + 1] - start);

        context.drawImage(
          front,
          feet[index] + (from - start) * cell, 0, (to - from) * cell, tall,
          from, top, to - from, tall,
        );
      }
    }

    folds.forEach((start, index) => {
      const edge = edges[index];
      const near = edge > start;
      const next = folds[near ? index + 1 : index - 1] ?? start;

      if (near && index < feet.length - 1) drawFace(left, index, start, edge);
      else if (edge < start && index > 0) drawFace(right, index - 1, edge, start);

      if (Math.abs(edge - start) >= Math.abs(next - start) * 0.985) return;

      context.fillStyle = `rgba(255, 244, 230, ${near ? 0.6 : 0.32})`;
      context.fillRect(near ? edge - 1 : edge, top - up, Math.max(1, Math.round(scale)), tall + up * 2);
    });
  };

  const turn = (time: number) => {
    const now = time / 1000;
    const delta = clamp(now - last, 0, 0.034);

    last = now;

    let goal = aim ?? 0;

    if (look !== null) {
      const part = (now - look) / LOOK_TIME;

      if (part < 1) {
        goal = -0.72 * Math.sin(2 * Math.PI * part) * Math.sin(Math.PI * part) ** 0.6;
      } else {
        look = null;
      }
    }

    goal = clamp(goal + (window.scrollY / run) * 1.25, -1, 1);

    const [pull, brake] = aim === null ? [17, 8] : [70, 15.5];

    speed += ((goal - eye) * pull - speed * brake) * delta;
    eye += speed * delta;

    if (window.devicePixelRatio !== density) measure();
    draw();

    const moving =
      played() < 1 ||
      look !== null ||
      Math.abs(goal - eye) > 0.0008 ||
      Math.abs(speed) > 0.0015;

    frame = moving && visible ? requestAnimationFrame(turn) : 0;
  };

  const wake = () => {
    if (frame || !visible) return;

    last = performance.now() / 1000;
    frame = requestAnimationFrame(turn);
  };

  const lookLater = (delay: number) => {
    window.clearTimeout(lookTimer);
    lookTimer = window.setTimeout(() => {
      if (visible && !document.hidden && aim === null && window.scrollY < 40) {
        look = performance.now() / 1000;
        wake();
      }

      lookLater(LOOK_EVERY);
    }, delay);
  };

  const face = (target: number) => {
    window.clearTimeout(releaseTimer);
    aim = clamp(target, -1, 1);
    look = null;
    wake();
  };

  const release = (delay = 0) => {
    if (aim === null) return;

    window.clearTimeout(releaseTimer);
    releaseTimer = window.setTimeout(() => {
      aim = null;
      wake();
      lookLater(LOOK_FIRST);
    }, delay);
  };

  const sideOf = (x: number) => {
    const box = strip.getBoundingClientRect();
    return ((x - box.left) / box.width) * 2 - 1;
  };

  const handleMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") {
      if (drag) face(drag.eye + (event.clientX - drag.x) / (width * 0.45));
    } else if (event.clientY > strip.getBoundingClientRect().bottom + REACH) {
      release();
    } else {
      face(sideOf(event.clientX) * 1.1);
    }
  };

  const handleDown = (event: PointerEvent) => {
    if (event.pointerType === "touch") drag = { x: event.clientX, eye };
  };

  const handleUp = (event: PointerEvent) => {
    if (!drag) return;

    if (Math.abs(event.clientX - drag.x) < TAP) face(sideOf(event.clientX) * 1.6);

    drag = null;
    release(1000);
  };

  const handleLeave = (event: PointerEvent) => {
    if (event.pointerType !== "touch") release();
  };

  const handleCancel = () => {
    drag = null;
    release();
  };

  const show = () => strip.classList.add("is-drawn");

  const refresh = () => {
    measure();
    draw();
  };

  // A restart of the browser's graphics empties every canvas. The print stands
  // in until they can be drawn again.
  const handleLost = () => strip.classList.remove("is-drawn");

  const handleRestored = () => {
    refresh();
    show();
  };

  refresh();

  // The print opens by itself if the canvas is late, and is left to finish.
  if (clock && played() > 0 && played() < 1) void clock.finished.then(show, show);
  else show();

  const stopWaiting = whenSteady(() => {
    const now = Number(clock?.currentTime ?? 0) / 1000;

    if (played() === 0) strip.style.setProperty("--opens", `${Math.max(OPEN_AT, now)}s`);
  }, OPEN_HOLD);

  const resizing = new ResizeObserver(() => {
    if (strip.clientWidth === width && strip.clientHeight === height) return;

    refresh();
  });

  const watching = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;

    if (visible) wake();
  });

  const stopTheme = subscribeToTheme(refresh);

  resizing.observe(strip);
  canvas.addEventListener("contextlost", handleLost);
  canvas.addEventListener("contextrestored", handleRestored);

  if (!still) {
    watching.observe(strip);
    window.addEventListener("scroll", wake, { passive: true });
    hero.addEventListener("pointermove", handleMove);
    hero.addEventListener("pointerleave", handleLeave);
    strip.addEventListener("pointerdown", handleDown);
    strip.addEventListener("pointerup", handleUp);
    strip.addEventListener("pointercancel", handleCancel);
    lookLater(LOOK_FIRST);
    wake();
  }

  return () => {
    stopWaiting();
    cancelAnimationFrame(frame);
    window.clearTimeout(lookTimer);
    window.clearTimeout(releaseTimer);
    resizing.disconnect();
    watching.disconnect();
    stopTheme();
    canvas.removeEventListener("contextlost", handleLost);
    canvas.removeEventListener("contextrestored", handleRestored);
    window.removeEventListener("scroll", wake);
    hero.removeEventListener("pointermove", handleMove);
    hero.removeEventListener("pointerleave", handleLeave);
    strip.removeEventListener("pointerdown", handleDown);
    strip.removeEventListener("pointerup", handleUp);
    strip.removeEventListener("pointercancel", handleCancel);
  };
}
