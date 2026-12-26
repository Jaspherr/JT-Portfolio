import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";

import VideoReel from "@/components/sections/VideoReel";
import Image from "@/components/ui/Image";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";

const CERTIFICATES = {
  bsdp: {
    src: "/certificate/BSDP.png",
    name: "Best System Development Project",
  },
  moud: {
    src: "/certificate/MOUD.png",
    name: "Most Outstanding UI/UX Designer",
  },
} as const;

type CertificateKey = keyof typeof CERTIFICATES;

const subscribeToNothing = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

const CERTIFICATE_LINK = "about-certificate-trigger";

const isCertificateLink = (target: EventTarget) =>
  target instanceof Element && target.classList.contains(CERTIFICATE_LINK);

type CertificateLinkProps = {
  certificate: CertificateKey;
  children: ReactNode;
  onEnter: (key: CertificateKey, event: PointerEvent<HTMLAnchorElement>) => void;
  onMove: (key: CertificateKey, event: PointerEvent<HTMLAnchorElement>) => void;
  onLeave: () => void;
  onDismiss: () => void;
  onKeyboardFocus: (key: CertificateKey, event: FocusEvent<HTMLAnchorElement>) => void;
  onBlur: () => void;
};

function CertificateLink({
  certificate,
  children,
  onEnter,
  onMove,
  onLeave,
  onDismiss,
  onKeyboardFocus,
  onBlur,
}: CertificateLinkProps) {
  return (
    <a
      href={CERTIFICATES[certificate].src}
      className={CERTIFICATE_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onPointerEnter={(event) => onEnter(certificate, event)}
      onPointerMove={(event) => onMove(certificate, event)}
      onPointerLeave={onLeave}
      onPointerCancel={onDismiss}
      onPointerDown={onDismiss}
      onClick={onDismiss}
      onDragStart={(event) => event.preventDefault()}
      onFocus={(event) => onKeyboardFocus(certificate, event)}
      onBlur={onBlur}
      aria-label={`View certificate for ${CERTIFICATES[certificate].name}`}
    >
      {children}
    </a>
  );
}

export default function About() {
  const hydrated = useHydrated();
  const certificateRef = useRef<HTMLSpanElement>(null);
  const [certificateVisible, setCertificateVisible] = useState(false);
  // Which certificate the preview shows. Kept while the preview fades out,
  // so the image never swaps mid-fade.
  const [activeCertificate, setActiveCertificate] =
    useState<CertificateKey>("moud");
  const previewSuppressedRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const dismissedAtRef = useRef<{ x: number; y: number } | null>(null);

  const dismissCertificate = useCallback(() => {
    previewSuppressedRef.current = true;
    dismissedAtRef.current = lastPointerRef.current;
    setCertificateVisible(false);
  }, []);

  useEffect(() => {
    const onWindowReturn = () => {
      setCertificateVisible(false);
      if (!document.querySelector(`.${CERTIFICATE_LINK}:hover`)) {
        previewSuppressedRef.current = false;
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") onWindowReturn();
      else dismissCertificate();
    };

    const onWindowPointerOut = (event: globalThis.PointerEvent) => {
      if (event.relatedTarget === null) dismissCertificate();
    };

    const onWindowPointerMove = (event: globalThis.PointerEvent) => {
      if (!previewSuppressedRef.current) return;
      if (!event.composedPath().some(isCertificateLink)) {
        previewSuppressedRef.current = false;
        dismissedAtRef.current = null;
      }
    };

    window.addEventListener("blur", dismissCertificate);
    window.addEventListener("focus", onWindowReturn);
    window.addEventListener("pagehide", dismissCertificate);
    window.addEventListener("pointerout", onWindowPointerOut);
    window.addEventListener("pointermove", onWindowPointerMove, {
      capture: true,
    });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.removeEventListener("blur", dismissCertificate);
      window.removeEventListener("focus", onWindowReturn);
      window.removeEventListener("pagehide", dismissCertificate);
      window.removeEventListener("pointerout", onWindowPointerOut);
      window.removeEventListener("pointermove", onWindowPointerMove, {
        capture: true,
      });
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [dismissCertificate]);

  const positionCertificate = (clientX: number, clientY: number) => {
    const preview = certificateRef.current;
    if (!preview) return;

    const width = preview.offsetWidth;
    const height = preview.offsetHeight;
    const gap = 14;
    const margin = 12;

    let left = clientX + gap;
    if (left + width > window.innerWidth - margin) {
      left = clientX - width - gap;
    }
    left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));

    let top = clientY + gap;
    if (top + height > window.innerHeight - margin) {
      top = clientY - height - gap;
    }
    top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));

    preview.style.left = `${left}px`;
    preview.style.top = `${top}px`;
    preview.dataset.placement = top < clientY ? "top" : "bottom";
  };

  const moveCertificate = (
    key: CertificateKey,
    event: PointerEvent<HTMLAnchorElement>,
  ) => {
    if (
      event.pointerType === "touch" ||
      previewSuppressedRef.current ||
      !document.hasFocus()
    )
      return;

    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    setActiveCertificate(key);
    positionCertificate(event.clientX, event.clientY);
    setCertificateVisible(true);
  };

  const enterCertificate = (
    key: CertificateKey,
    event: PointerEvent<HTMLAnchorElement>,
  ) => {
    if (event.pointerType === "touch" || !document.hasFocus()) return;

    if (previewSuppressedRef.current) {
      const dismissed = dismissedAtRef.current;
      if (
        dismissed &&
        Math.hypot(event.clientX - dismissed.x, event.clientY - dismissed.y) < 2
      )
        return;
    }

    previewSuppressedRef.current = false;
    dismissedAtRef.current = null;
    moveCertificate(key, event);
  };

  const leaveCertificate = () => {
    setCertificateVisible(false);
    lastPointerRef.current = null;
    previewSuppressedRef.current = false;
    dismissedAtRef.current = null;
  };

  const focusCertificate = (
    key: CertificateKey,
    event: FocusEvent<HTMLAnchorElement>,
  ) => {
    if (
      previewSuppressedRef.current ||
      !document.hasFocus() ||
      !event.currentTarget.matches(":focus-visible")
    )
      return;

    const rect = event.currentTarget.getBoundingClientRect();
    setActiveCertificate(key);
    positionCertificate(rect.right, rect.top);
    setCertificateVisible(true);
  };

  const hideCertificate = () => setCertificateVisible(false);

  const certificateHandlers = {
    onEnter: enterCertificate,
    onMove: moveCertificate,
    onLeave: leaveCertificate,
    onDismiss: dismissCertificate,
    onKeyboardFocus: focusCertificate,
    onBlur: hideCertificate,
  };

  return (
    <>
      <section id="about" className="section shell about">
        <div className="about-main">
          <div className="about-story">
            <h2 data-draft="set">
              A bit about the <em>person behind it.</em>
            </h2>
            <p className="about-lead">
              <span className="ink-run">
                I&apos;m Jaspher, a Design Engineer who enjoys figuring things
                out, trying different approaches, and seeing where an idea can
                go. I&apos;m currently exploring how design, code, and prompt
                engineering fit together.
              </span>
            </p>

            <p>
              <span className="ink-run">
                So far, that&apos;s meant school projects that grew into full
                systems, an internship designing and building an admin platform,
                and some freelance video editing that taught me a thing or two
                about pacing, visuals, and motion.
              </span>
            </p>

            <p>
              <span className="ink-run">
                Lately, I&apos;ve been exploring prompt engineering and how it
                fits into my creative process. I start with an idea, use AI to
                think through the details and help build it, then review the
                results, refine what needs work, and keep experimenting until
                everything feels right.
              </span>
            </p>

            <p>
              <span className="ink-run">
                I&apos;d rather make something useful and thoughtful than
                complicated for the sake of it. I&apos;m still learning as I go,
                and this portfolio is part of that.
              </span>
            </p>
          </div>

          <section className="about-block" aria-labelledby="about-moment">
            <h3 id="about-moment">Along the way</h3>

            <p className="about-moment">
              <Link to="/projects/sakay">Sakay</Link>
              <span className="ink-run">, our capstone, received </span>
              <CertificateLink certificate="bsdp" {...certificateHandlers}>
                <em>Best System Dev. Project</em>
              </CertificateLink>
              <span className="ink-run">
                , and my UI/UX work on it was recognised as{" "}
              </span>
              <CertificateLink certificate="moud" {...certificateHandlers}>
                <em>Most Outstanding UI/UX Designer.</em>
              </CertificateLink>
            </p>
          </section>
        </div>

        <div className="about-notes">
          <section className="about-block" aria-labelledby="about-work">
            <h3 id="about-work">Where I&apos;ve worked</h3>

            <ol className="about-roles">
              {experience.map(({ index, company, role, date, text, reel }) => (
                <li key={index} className="about-role">
                  <span className="about-role-date">
                    <span className="ink-run">{date}</span>
                  </span>

                  <div>
                    <strong>
                      <span className="ink-run">{role}</span>
                    </strong>
                    <span className="about-role-company">
                      <span className="ink-run">{company}</span>
                    </span>
                    <p>
                      <span className="ink-run">{text}</span>
                    </p>

                    {reel && (
                      <VideoReel label={reel.label} videos={reel.videos} />
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="about-block" aria-labelledby="about-tools">
            <h3 id="about-tools">What I reach for</h3>

            <dl className="about-tools">
              {skills.map(({ n, title, desc, chips }) => (
                <div key={n} className="about-tool">
                  <dt>
                    {title}
                    <span>{desc}</span>
                  </dt>
                  <dd>
                    <span className="ink-run">{chips.join(" · ")}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </section>
      {hydrated &&
        createPortal(
          <span
            ref={certificateRef}
            className={`about-certificate-preview${certificateVisible ? " is-visible" : ""}`}
            aria-hidden="true"
          >
            {(Object.keys(CERTIFICATES) as CertificateKey[]).map((key) => (
              <Image
                key={key}
                src={CERTIFICATES[key].src}
                alt=""
                width={326}
                height={245}
                loading="eager"
                hidden={key !== activeCertificate}
                onLoad={() => {
                  if (
                    key === activeCertificate &&
                    lastPointerRef.current &&
                    certificateVisible
                  ) {
                    positionCertificate(
                      lastPointerRef.current.x,
                      lastPointerRef.current.y,
                    );
                  }
                }}
              />
            ))}
          </span>,
          document.body,
        )}
    </>
  );
}