import type { CSSProperties, PointerEvent } from "react";

const WORD = "JASPHER";

function measure(event: PointerEvent<HTMLSpanElement>) {
  const letter = event.currentTarget;

  letter.dataset.width = String(Math.round(letter.getBoundingClientRect().width));
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-wordmark">
        <span className="sr-only">Jaspher</span>
        <span className="footer-wordmark-text" data-word={WORD} aria-hidden="true">
          {[...WORD].map((letter, index) => (
            <span
              key={letter}
              className={index < 3 ? "footer-wordmark-solid" : "footer-wordmark-line"}
              style={{ "--i": index } as CSSProperties}
              onPointerEnter={measure}
            >
              {letter}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
