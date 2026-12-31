"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/lib/useInView";

interface PlayInViewProps {
  className?: string;
  style?: CSSProperties;
  /** "span" when the doodle sits inside a paragraph. */
  as?: "div" | "span";
  /** For purely decorative drawings. */
  decorative?: boolean;
  children: ReactNode;
}

/** Keys that scroll the page. */
const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);

/**
 * Sets data-playing once the visitor has scrolled and the element is in view;
 * the doodle CSS holds every animation paused until then, so off-screen loops
 * don't run, and nothing starts on page load — even doodles already on screen
 * wait for the first scroll.
 *
 * Only the visitor's own scrolling counts (wheel, touch, scroll keys, or the
 * scrollbar). The browser also fires scroll events when it moves the page
 * itself — restoring the position on reload, or jumping to the top when
 * arriving from another page — and those mustn't start anything.
 */
export function PlayInView({ className, style, as: Tag = "div", decorative, children }: PlayInViewProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (scrolled) return;
    const start = () => setScrolled(true);
    const onKey = (event: KeyboardEvent) => SCROLL_KEYS.has(event.key) && start();
    // A scroll right after arriving is the browser's; one after that with no
    // wheel/touch/key behind it is the scrollbar being dragged.
    const arrivedAt = performance.now();
    const onScroll = () => performance.now() - arrivedAt > 600 && start();
    const opts = { passive: true } as const;
    window.addEventListener("wheel", start, opts);
    window.addEventListener("touchmove", start, opts);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, opts);
    return () => {
      window.removeEventListener("wheel", start);
      window.removeEventListener("touchmove", start);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [scrolled]);

  return (
    <Tag ref={ref as never} className={className} style={style} data-playing={(inView && scrolled) || undefined} aria-hidden={decorative || undefined}>
      {children}
    </Tag>
  );
}
