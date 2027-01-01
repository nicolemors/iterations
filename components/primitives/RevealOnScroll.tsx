"use client";

import type { ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import styles from "./RevealOnScroll.module.css";

interface RevealOnScrollProps {
  children: ReactNode;
}

/**
 * Thin client-side leaf for the entrance fade/slide used across the
 * homepage's chapters. Kept narrow on purpose — each chapter component stays
 * a Server Component; only this small wrapper needs "use client".
 */
export function RevealOnScroll({ children }: RevealOnScrollProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`${styles.reveal} ${inView ? styles.visible : ""}`}>
      {children}
    </div>
  );
}
