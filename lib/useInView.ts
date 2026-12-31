"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The one shared non-visual utility: tracks whether an element has entered
 * the viewport, via IntersectionObserver. Behavior, not a styled component,
 * so it doesn't conflict with the "don't over-componentize visuals" rule.
 */
export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Skip the observed delay entirely for reduced-motion users — never a
    // content-hidden-then-shown flash, not even for a near-zero transition.
    // One-time client-only read of a browser API (matchMedia doesn't exist
    // during SSR), not a derived-state anti-pattern.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, ...options },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView };
}
