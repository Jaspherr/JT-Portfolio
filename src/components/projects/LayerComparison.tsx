import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";

import Image from "@/components/ui/Image";
import { cn, padIndex } from "@/lib/utils";
import type { LayerComparison as Comparison } from "@/types";

type Layer = "drawn" | "specified" | "built";

const LAYERS: { id: Layer; label: string }[] = [
  { id: "drawn", label: "Drawn" },
  { id: "specified", label: "Specified" },
  { id: "built", label: "Built" },
];

const SIZES = {
  web: "(max-width: 1100px) 94vw, 920px",
  mobile: "(max-width: 480px) 90vw, 380px",
};

export default function LayerComparison({
  comparison,
}: {
  comparison: Comparison;
}) {
  const {
    title,
    text,
    type,
    frame,
    drawn,
    built,
    versions,
    captions,
    outlines = [],
    measures = [],
    changes,
  } = comparison;
  const layers = versions
    ? [
        { id: "drawn" as const, label: versions[0] },
        { id: "built" as const, label: versions[1] },
      ]
    : LAYERS;
  const [before, after] = versions ?? ["the design", "the build"];
  const [drawnShare, setDrawnShare] = useState(50);
  const [measured, setMeasured] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [line, setLine] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  const active: Layer | null =
    drawnShare === 0
      ? "built"
      : drawnShare === 100
        ? measured
          ? "specified"
          : "drawn"
        : null;
  const redline = active === "built" ? selected : null;

  function show(layer: Layer) {
    setDragging(false);
    setDrawnShare(layer === "built" ? 0 : 100);
    if (layer !== "built") setMeasured(layer === "specified");
  }

  function preview(event: PointerEvent, index: number) {
    if (event.pointerType === "mouse" && active === "built") setSelected(index);
  }

  useLayoutEffect(() => {
    const body = bodyRef.current;

    if (!body || redline === null) return;

    const draw = () => {
      const marker = body.querySelectorAll(".layers-marker")[redline];
      const note = body.querySelectorAll(".layers-changes li")[redline];
      const origin = body.getBoundingClientRect();
      const from = note.getBoundingClientRect();
      const to = marker.getBoundingClientRect();

      if (from.left < to.right) {
        setLine("");
        return;
      }

      const startX = from.left - origin.left;
      const startY = from.top - origin.top + 30;
      const endX = to.right - origin.left;
      const endY = to.top - origin.top + to.height / 2;
      const stage = body.querySelector(".layers-stage")!.getBoundingClientRect();
      const bend = (stage.right + from.left) / 2 - origin.left;

      setLine(`M${startX} ${startY}H${bend}V${endY}H${endX}`);
    };

    const observer = new ResizeObserver(draw);
    observer.observe(body);

    return () => observer.disconnect();
  }, [redline]);

  const percentX = (value: number) => `${(value / frame.width) * 100}%`;
  const percentY = (value: number) => `${(value / frame.height) * 100}%`;

  return (
    <article className={`layers-comparison is-${type}`}>
      <header className="layers-header">
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <div
          className="layers-controls"
          role="group"
          aria-label={`Choose a layer for the ${title.toLowerCase()}`}
        >
          {layers.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              onClick={() => show(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <div ref={bodyRef} className="layers-body">
        <div className="layers-figure">
          <div
            className={cn("layers-stage", dragging && "is-dragging")}
            style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
          >
            <Image src={drawn.src} alt={drawn.alt} fill sizes={SIZES[type]} />
            <div
              className={cn("layers-spec", measured && "is-visible")}
              aria-hidden="true"
            >
              {outlines.map(([x, y, width, height]) => (
                <i
                  key={`${x}-${y}`}
                  className="layers-outline"
                  style={{
                    left: percentX(x),
                    top: percentY(y),
                    width: percentX(width),
                    height: percentY(height),
                  }}
                />
              ))}
              {measures.map(({ axis, x, y, length }) => (
                <span
                  key={`${axis}-${x}-${y}`}
                  className={`layers-measure layers-measure--${axis}`}
                  style={{
                    left: percentX(x),
                    top: percentY(y),
                    ...(axis === "x"
                      ? { width: percentX(length) }
                      : { height: percentY(length) }),
                  }}
                >
                  <b>{length}</b>
                </span>
              ))}
            </div>
            <div
              className="layers-built"
              style={{ clipPath: `inset(0 0 0 ${drawnShare}%)` }}
            >
              <Image src={built.src} alt={built.alt} fill sizes={SIZES[type]} />
              {changes.map(({ title: change, area: [x, y, w, h] }, index) => (
                <span
                  key={change}
                  className={cn(
                    "layers-area",
                    redline === index && "is-selected",
                  )}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    width: `${w}%`,
                    height: `${h}%`,
                  }}
                  aria-hidden="true"
                >
                  <b className="layers-marker">{index + 1}</b>
                </span>
              ))}
            </div>
            <input
              className="layers-range"
              type="range"
              min={0}
              max={100}
              value={drawnShare}
              aria-label={`Compare ${before} with ${after}: ${title}`}
              aria-valuetext={`${drawnShare}% ${before}, ${100 - drawnShare}% ${after}`}
              onChange={(event) => {
                setDragging(true);
                setDrawnShare(Number(event.target.value));
              }}
            />
            <div
              className="layers-divider"
              style={{ transform: `translateX(${drawnShare}%)` }}
              aria-hidden="true"
            >
              <span />
            </div>
          </div>
          <p className="layers-caption" aria-live="polite">
            {active ? captions[active] : captions.compare}
          </p>
        </div>
        <div className="layers-notes">
          <h4 className="case-small-label">WHAT CHANGED</h4>
          <ol className="layers-changes">
            {changes.map(({ title: change, text: note }, index) => (
              <li
                key={change}
                className={cn(redline === index && "is-selected")}
                onPointerEnter={(event) => preview(event, index)}
              >
                <span aria-hidden="true">{padIndex(index + 1)}</span>
                <div>
                  <button
                    type="button"
                    aria-pressed={redline === index}
                    onClick={() => {
                      setSelected(index);
                      show("built");
                    }}
                  >
                    {change}
                  </button>
                  <p>{note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {redline !== null && line && (
          <svg className="layers-redline" aria-hidden="true">
            <path key={redline} d={line} pathLength={1} />
          </svg>
        )}
      </div>
    </article>
  );
}
