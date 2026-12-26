const CORNER = 0.62;
const MARGIN = 0.1;

const round = (value: number) => Math.round(value * 1000) / 1000;

function createPen(stretch: number) {
  let path = "";
  let x = 0;
  let y = 0;

  const add = (command: string, ...points: [number, number][]) => {
    path += command + points.map(([px, py]) => `${round(px / stretch)} ${round(py)}`).join(" ");
    [x, y] = points[points.length - 1];
    return pen;
  };

  const pen = {
    from: (toX: number, toY: number) => add("M", [toX, toY]),
    line: (toX: number, toY: number) => add("L", [toX, toY]),
    curve: (a: [number, number], b: [number, number], to: [number, number]) =>
      add("C", a, b, to),
    turn: (toX: number, toY: number, cornerX: number, cornerY: number) =>
      add(
        "C",
        [x + (cornerX - x) * CORNER, y + (cornerY - y) * CORNER],
        [toX + (cornerX - toX) * CORNER, toY + (cornerY - toY) * CORNER],
        [toX, toY],
      ),
    path: () => path,
  };

  return pen;
}

type Pen = ReturnType<typeof createPen>;

type Letter = {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  /* Centre lines of the outer strokes and the crossbar. */
  left: number;
  right: number;
  top: number;
  base: number;
  middle: number;
  stem: number;
  bar: number;
  corner: number;
};

const LETTERS: Record<string, (pen: Pen, letter: Letter) => void> = {
  J(pen, { y0, y1, left, right, base, middle, corner }) {
    const across = Math.min(corner, (right - left) / 2);

    pen
      .from(right, y0)
      .line(right, base - corner)
      .turn(right - across, base, right, base)
      .line(left + across, base)
      .turn(left, base - corner, left, base)
      .line(left, middle + (y1 - y0) * 0.12);
  },

  A(pen, { y1, left, right, top, middle, corner }) {
    const across = Math.min(corner, (right - left) / 2);

    pen
      .from(left, y1)
      .line(left, top + corner)
      .turn(left + across, top, left, top)
      .line(right - across, top)
      .turn(right, top + corner, right, top)
      .line(right, y1);
    pen.from(left, middle).line(right, middle);
  },

  S(pen, { y0, y1, left, right, top, base, middle, bar, corner }) {
    const across = Math.min(corner, (right - left) / 2);
    const bend = Math.min((y1 - y0) * 0.17, (right - left) * 0.9 + bar * 0.2);
    const tip = (y1 - y0) * 0.3;
    const down = Math.min(corner, (middle - bend - top) * 0.92);

    pen
      .from(right, y0 + tip)
      .line(right, top + down)
      .turn(right - across, top, right, top)
      .line(left + across, top)
      .turn(left, top + down, left, top)
      .line(left, middle - bend)
      .curve([left, middle - bend * 0.12], [right, middle + bend * 0.12], [right, middle + bend])
      .line(right, base - down)
      .turn(right - across, base, right, base)
      .line(left + across, base)
      .turn(left, base - down, left, base)
      .line(left, y1 - tip);
  },

  P(pen, { y0, y1, left, right, top, middle, stem, corner }) {
    const down = Math.min(corner, (middle - top) / 2);
    const across = Math.min(down, right - left - stem / 2);

    pen.from(left, y0).line(left, y1);
    pen
      .from(left, top)
      .line(right - across, top)
      .turn(right, top + down, right, top)
      .line(right, middle - down)
      .turn(right - across, middle, right, middle)
      .line(left, middle);
  },

  H(pen, { y0, y1, left, right, middle }) {
    pen.from(left, y0).line(left, y1);
    pen.from(right, y0).line(right, y1);
    pen.from(left, middle).line(right, middle);
  },

  E(pen, { x0, x1, y0, y1, left, top, base, middle }) {
    pen.from(left, y0).line(left, y1);
    pen.from(x0, top).line(x1, top);
    pen.from(left, middle).line(x1 - (x1 - x0) * 0.07, middle);
    pen.from(x0, base).line(x1, base);
  },

  R(pen, { y0, y1, left, right, top, middle, stem, corner }) {
    const down = Math.min(corner, (middle - top) / 2);
    const across = Math.min(down, right - left - stem / 2);
    const waist = down * 0.82;

    pen.from(left, y0).line(left, y1);
    pen
      .from(left, top)
      .line(right - across, top)
      .turn(right, top + down, right, top)
      .line(right, middle - waist)
      .turn(right - across, middle, right, middle)
      .line(left, middle);
    pen
      .from(right - across, middle)
      .turn(right, middle + waist, right, middle)
      .line(right, y1);
  },

  D(pen, { y0, y1, left, right, top, base, stem, corner }) {
    const across = Math.min(corner, right - left - stem / 2);

    pen.from(left, y0).line(left, y1);
    pen
      .from(left, top)
      .line(right - across, top)
      .turn(right, top + corner, right, top)
      .line(right, base - corner)
      .turn(right - across, base, right, base)
      .line(left, base);
  },

  I(pen, { x0, x1, y0, y1, top, base }) {
    pen.from(x0, top).line(x1, top);
    pen.from((x0 + x1) / 2, y0).line((x0 + x1) / 2, y1);
    pen.from(x0, base).line(x1, base);
  },

  G(pen, { x1, y0, y1, left, right, top, base, middle, stem, bar, corner }) {
    const across = Math.min(corner, (right - left) / 2);

    pen
      .from(right, y0 + (y1 - y0) * 0.3)
      .line(right, top + corner)
      .turn(right - across, top, right, top)
      .line(left + across, top)
      .turn(left, top + corner, left, top)
      .line(left, base - corner)
      .turn(left + across, base, left, base)
      .line(right - across, base)
      .turn(right, base - corner, right, base)
      .line(right, middle - bar / 2);
    pen.from((left + right) / 2 + stem * 0.1, middle).line(x1, middle);
  },

  N(pen, { y0, y1, left, right, stem }) {
    const lean = (right - left) / (y1 - y0);

    pen.from(left, y0).line(left, y1);
    pen.from(right, y0).line(right, y1);
    pen
      .from(left - stem * lean, y0 - stem)
      .line(right + stem * lean, y1 + stem);
  },
};

/* The three words share an eight-part grid. Their last two letters, always ER,
   take one part each, so they stay put while the others change. */
export function letterStrip(word: string, width: number, height: number, slats: number) {
  const inset = (width / slats) * 0.42;
  const part = (width - inset * 2) / 8;
  const stem = Math.min(part * 0.27, height * 0.137);
  const bar = Math.min(part * 0.225, height * 0.13);
  const stretch = round(stem / bar);
  const gap = part * 0.06;
  const y0 = height * MARGIN;
  const y1 = height - y0;
  const pen = createPen(stretch);
  let x = inset;

  [...word].forEach((name, index) => {
    const span = index < word.length - 2 ? (part * 6) / (word.length - 2) : part;
    const x0 = x + gap;
    const x1 = x + span - gap;

    LETTERS[name](pen, {
      x0,
      x1,
      y0,
      y1,
      left: x0 + stem / 2,
      right: x1 - stem / 2,
      top: y0 + bar / 2,
      base: y1 - bar / 2,
      middle: height / 2,
      stem,
      bar,
      corner: Math.min(part * 0.36, height * 0.2),
    });
    x += span;
  });

  return { path: pen.path(), nib: round(bar), stretch, top: y0, bottom: y1 };
}
