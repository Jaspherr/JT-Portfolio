import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigationType, type Location } from "react-router";

import { applyHead, getRouteHead } from "@/lib/seo";

// Navbar links add history entries that all share the first visit's key.
const scrollKey = ({ key, hash }: Location) => key + hash;

// Coming back to an address with a #section, the browser jumps to that section
// on the next frame. Refreshing still relies on its restoring, so it is only
// held off for the moment.
function holdBrowserJump() {
  window.history.scrollRestoration = "manual";

  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      window.history.scrollRestoration = "auto";
    }),
  );
}

/* index.html marks the page as opening before its first paint. The mark goes
   once every part has played, or when leaving the page, so that coming back
   finds everything in place. */
function endOpening() {
  delete document.documentElement.dataset.opening;
}

export default function RouteEffects() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const [announcement, setAnnouncement] = useState("");

  const scrollPositions = useRef(new Map<string, number>());
  const previous = useRef(location);
  const currentKey = useRef(scrollKey(location));

  useEffect(() => {
    const record = () => {
      scrollPositions.current.set(currentKey.current, window.scrollY);
    };

    window.addEventListener("scroll", record, { passive: true });

    return () => window.removeEventListener("scroll", record);
  }, []);

  useEffect(() => {
    const parts = Array.from(document.querySelectorAll(".nav, .hero")).flatMap(
      (part) => part.getAnimations({ subtree: true }),
    );

    void Promise.allSettled(parts.map(({ finished }) => finished)).then(endOpening);
  }, []);

  useLayoutEffect(() => {
    const from = previous.current;

    previous.current = location;
    currentKey.current = scrollKey(location);

    if (from === location) {
      if (!document.head.querySelector("[data-route-head]")) {
        applyHead(getRouteHead(location.pathname).tags);
      }

      return;
    }

    if (from.pathname === location.pathname) return;

    endOpening();
    applyHead(getRouteHead(location.pathname).tags);
    setAnnouncement(document.title);

    const saved =
      navigationType === "POP"
        ? scrollPositions.current.get(scrollKey(location))
        : undefined;

    if (saved !== undefined) {
      if (location.hash) holdBrowserJump();

      window.scrollTo({ top: saved, behavior: "instant" });
      return;
    }

    const target = location.hash
      ? document.getElementById(decodeURIComponent(location.hash.slice(1)))
      : null;

    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location, navigationType]);

  return (
    <div className="sr-only" aria-live="assertive" role="alert">
      {announcement}
    </div>
  );
}