import { useState } from "react";

import Image from "@/components/ui/Image";
import { cn, padIndex } from "@/lib/utils";
import type { CaseStudyLayers } from "@/types";

type Props = {
  layers: CaseStudyLayers;
  number: string;
};

type Layer = "drawn" | "specified" | "built";

const LAYERS: { id: Layer; label: string }[] = [
  { id: "drawn", label: "Drawn" },
  { id: "specified", label: "Specified" },
  { id: "built", label: "Built" },
];

const SIZES = "(max-width: 800px) 94vw, 1320px";

export default function ProjectLayers({ layers, number }: Props) {
  const [drawnShare, setDrawnShare] = useState(50);
  const [measured, setMeasured] = useState(false);
  const [dragging, setDragging] = useState(false);

  const active: Layer | null =
    drawnShare === 0
      ? "built"
      : drawnShare === 100
        ? measured
          ? "specified"
          : "drawn"
        : null;

  function show(layer: Layer) {
    setDragging(false);
    setDrawnShare(layer === "built" ? 0 : 100);
    if (layer !== "built") setMeasured(layer === "specified");
  }

  const { frame } = layers;
  const percentX = (value: number) => `${(value / frame.width) * 100}%`;
  const percentY = (value: number) => `${(value / frame.height) * 100}%`;

  return (
    <section
      className="case-section shell case-layers"
      aria-labelledby="case-layers-label"
    >
      <div className="case-section-heading">
        <span>{number}</span>
        <p id="case-layers-label">DRAWN TO BUILT</p>
      </div>
      <div className="case-features-header">
        <h2 data-draft="set">
          Drawn, specified,
          <br />
          <em>then built.</em>
        </h2>
        <p>{layers.introduction}</p>
      </div>
      <div className="layers-controls" role="group" aria-label="Choose a layer">
        {LAYERS.map(({ id, label }) => (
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
      <div
        className={cn("layers-stage", dragging && "is-dragging")}
        style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
      >
        <Image src={layers.drawn.src} alt={layers.drawn.alt} fill sizes={SIZES} />
        <div
          className={cn("layers-spec", measured && "is-visible")}
          aria-hidden="true"
        >
          {layers.outlines.map(([x, y, width, height]) => (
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
          {layers.measures.map(({ axis, x, y, length }) => (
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
          <Image src={layers.built.src} alt={layers.built.alt} fill sizes={SIZES} />
          {layers.changes.map(({ title, marker }, index) => (
            <span
              key={title}
              className="layers-marker"
              style={{ left: `${marker[0]}%`, top: `${marker[1]}%` }}
              aria-hidden="true"
            >
              {index + 1}
            </span>
          ))}
        </div>
        <input
          className="layers-range"
          type="range"
          min={0}
          max={100}
          value={drawnShare}
          aria-label="Compare the design with the build"
          aria-valuetext={`${drawnShare}% design, ${100 - drawnShare}% build`}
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
        {active ? layers.captions[active] : layers.captions.compare}
      </p>
      <h3 className="case-small-label layers-changes-title">
        WHAT CHANGED IN THE BUILD
      </h3>
      <ol className="layers-changes">
        {layers.changes.map(({ title, text }, index) => (
          <li key={title}>
            <span aria-hidden="true">{padIndex(index + 1)}</span>
            <div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
