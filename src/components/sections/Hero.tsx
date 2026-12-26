import { ArrowDown } from "lucide-react";

import { useTurningPicture } from "@/hooks/useTurningPicture";
import { RESUME_URL } from "@/lib/site";
import { letterStrip } from "@/lib/strip-letters";

const PRINTS = [
  { shape: "wide", width: 1600, height: 440, slats: 32 },
  { shape: "portrait", width: 800, height: 528, slats: 32 },
  { shape: "phone", width: 390, height: 280, slats: 16 },
].map((print) => ({
  ...print,
  letters: letterStrip("JASPHER", print.width, print.height, print.slats),
}));

export default function Hero() {
  const { heroRef, stripRef, canvasRef } = useTurningPicture();

  return (
    <section ref={heroRef} id="intro" className="hero hero-intro">
      <div ref={stripRef} className="hero-strip" aria-hidden="true">
        <div className="hero-print">
          {PRINTS.map(({ shape, width, height, letters }) => (
            <svg
              key={shape}
              className={`hero-print-${shape}`}
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="none"
            >
              <path
                d={letters.path}
                transform={`scale(${letters.stretch} 1)`}
                strokeWidth={letters.nib}
              />
            </svg>
          ))}
        </div>

        <canvas ref={canvasRef} className="hero-picture" />
      </div>

      <div className="hero-copy shell">
        <div className="hero-title">
          <h1>Jaspher Tania</h1>
          <p>Design Engineer</p>
        </div>

        <p className="hero-lede">
          I design interfaces, then build them. It&apos;s mostly UI/UX and{" "}
          <span className="whitespace-nowrap">front-end</span> work, with an
          experiment on the side whenever I want to know how something works.
        </p>

        <div className="hero-links">
          <a href="#projects">
            See what I&apos;ve made
            <ArrowDown aria-hidden="true" />
          </a>

          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Résumé
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </div>
      </div>
    </section>
  );
}
