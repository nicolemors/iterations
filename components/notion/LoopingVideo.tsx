"use client";

import { useEffect, useRef, useState } from "react";

interface LoopingVideoProps {
  src: string;
  poster?: string;
  width: number;
  height: number;
  label: string;
  className?: string;
}

/**
 * A silent looping clip that plays like an animated image. Visitors who ask
 * for reduced motion get the still poster with controls instead, so it only
 * plays if they choose to.
 */
export function LoopingVideo({ src, poster, width, height, label, className }: LoopingVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(query.matches);
      const video = ref.current;
      if (!video) return;
      if (query.matches) video.pause();
      else video.play().catch(() => {});
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      width={width}
      height={height}
      style={{ maxWidth: width }}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
    />
  );
}
