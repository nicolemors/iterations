import type { CSSProperties } from "react";
import { PlayInView } from "./PlayInView";
import styles from "./doodles.module.css";

/** Figma's word-by-word "in" text animation: each word fades up from 0 opacity, left to right. */
export interface WordReveal {
  startMs: number;
  staggerMs: number;
  durationMs: number;
  ease: string;
}

interface HandNoteProps {
  lines: string[];
  /** Positions and rotates the note; see the placement classes in doodles.module.css. */
  className?: string;
  reveal?: WordReveal;
}

/** A handwritten margin note. Static, or revealed word by word when it scrolls into view. */
export function HandNote({ lines, className = "", reveal }: HandNoteProps) {
  let word = 0;
  return (
    <PlayInView as="span" className={`${styles.note} ${className}`}>
      {lines.map((line) => (
        <span key={line} className={styles.noteLine}>
          {reveal
            ? line.split(" ").map((text, i) => {
                const style = {
                  animationDelay: `${reveal.startMs + word++ * reveal.staggerMs}ms`,
                  animationDuration: `${reveal.durationMs}ms`,
                  animationTimingFunction: reveal.ease,
                } as CSSProperties;
                return (
                  <span key={i} className={styles.word} style={style}>
                    {i > 0 && " "}
                    {text}
                  </span>
                );
              })
            : line}
        </span>
      ))}
    </PlayInView>
  );
}
