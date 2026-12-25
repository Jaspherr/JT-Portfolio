export type LayerSpec = {
  targets: string;
  drift?: number;
  rise?: number;
  lag?: number;
  over?: number;
};

type HorizontalScrollOptions = {
  section: HTMLElement;
  pin: HTMLElement;
  track: HTMLElement;
  panels: string;
  layers: LayerSpec[];
};

type Layer = {
  element: HTMLElement;
  spec: LayerSpec;
  left: number;
  written: string;
};

type Panel = {
  element: HTMLElement;
  left: number;
  width: number;
  layers: Layer[];
  loaded: boolean;
};

const PICKUP = 0.35;
const SLOWDOWN = 0.6;
const SETTLE = 0.35;
const EDGE_SPEED = 0.35;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

function createPath(range: number, travel: number, viewport: number) {
  const pickup = Math.min(viewport * PICKUP, range / 2);
  const slow = Math.min(viewport * SLOWDOWN, range / 2);
  const settle = viewport * SETTLE;
  const eased = 1 - EDGE_SPEED;
  const held = (pickup * eased) / 2;
  const speed = travel / (range - held - (slow * eased) / 2);

  return (offset: number) => {
    if (offset <= 0) return 0;

    if (offset <= pickup) {
      return speed * (EDGE_SPEED * offset + (eased * offset ** 2) / (2 * pickup));
    }

    if (offset <= range - slow) return speed * (offset - held);

    if (offset <= range) {
      const run = offset - (range - slow);
      return speed * (offset - held - (eased * run ** 2) / (2 * slow));
    }

    const run = Math.min(offset - range, settle);
    return travel + speed * EDGE_SPEED * (run - run ** 2 / (2 * settle));
  };
}

export function createHorizontalScroll({
  section,
  pin,
  track,
  panels: panelSelector,
  layers: specs,
}: HorizontalScrollOptions) {
  const panels: Panel[] = Array.from(
    track.querySelectorAll<HTMLElement>(panelSelector),
  ).map((element) => ({
    element,
    left: 0,
    width: 0,
    loaded: false,
    layers: specs.flatMap((spec) =>
      Array.from(element.querySelectorAll<HTMLElement>(spec.targets)).map(
        (layer) => ({ element: layer, spec, left: 0, written: "" }),
      ),
    ),
  }));

  let width = 0;
  let height = 0;
  let range = 0;
  let travel = 0;
  let path = (offset: number) => offset;
  let offset = 0;
  let trackX = NaN;
  let focusFrame = 0;

  const snap = (value: number) => {
    const ratio = window.devicePixelRatio || 1;
    return Math.round(value * ratio) / ratio;
  };

  const placeLayer = (layer: Layer, panelLeft: number, x: number) => {
    const { drift = 0, rise = 0, lag = 0, over = 0.5 } = layer.spec;
    const entered = clamp((width - layer.left - x) / (over * width), 0, 1);
    const unsettled = (1 - entered) ** 3;
    const moveX = drift * panelLeft + lag * width * unsettled;
    const moveY = rise * height * unsettled;
    const value = `${moveX.toFixed(2)}px ${moveY.toFixed(2)}px`;

    if (value === layer.written) return;

    layer.written = value;
    layer.element.style.translate = value;
  };

  const update = () => {
    offset = -section.getBoundingClientRect().top;

    const x = snap(-path(offset));
    document.documentElement.toggleAttribute(
      "data-panning",
      offset > 0 && offset < range + height / 2,
    );

    const near = offset > -2 * height && offset < range + height;

    if (near) {
      for (const panel of panels) {
        // Lazy images inside a clipped box only load once visible.
        if (panel.loaded || panel.left + x > width * 2) continue;

        panel.loaded = true;
        panel.element
          .querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
          .forEach((image) => (image.loading = "eager"));
      }
    }

    if (x === trackX) return;

    trackX = x;
    track.style.transform = `translate3d(${x}px, 0, 0)`;

    for (const panel of panels) {
      const left = panel.left + x;

      if (left > width * 1.25 || left + panel.width < width * -0.25) continue;

      for (const layer of panel.layers) placeLayer(layer, left, x);
    }
  };

  const measure = () => {
    const progress = range ? offset / range : 0;
    const previousRange = range;

    for (const { layers } of panels) {
      for (const layer of layers) {
        layer.element.style.translate = "none";
        layer.written = "";
      }
    }

    width = pin.clientWidth;
    height = pin.clientHeight;
    range = Math.max(section.clientHeight - pin.offsetHeight, 1);
    travel = Math.max(track.offsetWidth - width, 0);
    path = createPath(range, travel, height);

    const origin = track.getBoundingClientRect().left;

    for (const panel of panels) {
      const box = panel.element.getBoundingClientRect();
      panel.left = box.left - origin;
      panel.width = box.width;

      for (const layer of panel.layers) {
        layer.left = layer.element.getBoundingClientRect().left - origin;
      }
    }

    if (
      previousRange &&
      previousRange !== range &&
      progress > 0 &&
      progress < 1
    ) {
      window.scrollTo({ top: scrollTopFor(progress * range), behavior: "instant" });
    }

    trackX = NaN;
    update();
  };

  const scrollTopFor = (target: number) =>
    window.scrollY + section.getBoundingClientRect().top + target;

  const offsetFor = (distance: number) => {
    let low = 0;
    let high = range;

    for (let i = 0; i < 24; i += 1) {
      const middle = (low + high) / 2;
      if (path(middle) < distance) low = middle;
      else high = middle;
    }

    return high;
  };

  // Browsers cannot scroll a transformed track to a focused control.
  const handleFocus = ({ target }: FocusEvent) => {
    if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) {
      return;
    }

    cancelAnimationFrame(focusFrame);
    focusFrame = requestAnimationFrame(() => {
      const panel = panels.find(({ element }) => element.contains(target));

      if (!panel) return;

      update();

      const pinned = offset >= 0 && offset <= range;
      const box = target.getBoundingClientRect();
      const margin = 24;

      if (pinned && box.left >= margin && box.right <= width - margin) return;

      window.scrollTo({
        top: scrollTopFor(offsetFor(Math.min(panel.left, travel))),
        behavior: pinned ? "smooth" : "instant",
      });
    });
  };

  const observer = new ResizeObserver(measure);

  measure();
  observer.observe(pin);
  observer.observe(track);
  window.addEventListener("scroll", update, { passive: true });
  track.addEventListener("focusin", handleFocus);

  return {
    current() {
      if (offset < 0 || offset > range) return null;

      const middle = width / 2 - trackX;

      return (
        panels.find(({ left, width: own }) => middle < left + own)?.element ??
        null
      );
    },
    destroy() {
      observer.disconnect();
      cancelAnimationFrame(focusFrame);
      window.removeEventListener("scroll", update);
      track.removeEventListener("focusin", handleFocus);
      track.style.removeProperty("transform");
      document.documentElement.removeAttribute("data-panning");

      for (const { layers } of panels) {
        for (const { element } of layers) element.style.removeProperty("translate");
      }
    },
  };
}
