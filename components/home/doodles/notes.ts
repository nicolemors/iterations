import type { WordReveal } from "./HandNote";

// Copy and timing for the homepage's handwritten margin notes, Figma 491:9425.
// Reveal timings are Figma's word-animation values (start, stagger, per-word duration, easing),
// played about 30% faster.

export interface MarginNote {
  lines: string[];
  reveal?: WordReveal;
}

const EASE_OUT = "cubic-bezier(0, 0, 0.58, 1)";
const SPEED = 0.7;

function reveal(startMs: number, staggerMs: number, durationMs: number, ease: string): WordReveal {
  return { startMs: startMs * SPEED, staggerMs: staggerMs * SPEED, durationMs: durationMs * SPEED, ease };
}

export const LITHIA_NOTE: MarginNote = {
  lines: ["I have worked at", "Lithia for 5 years!"],
  reveal: reveal(200, 523.66, 534.35, EASE_OUT),
};

export const SEQUOIA_NOTE: MarginNote = {
  lines: ["this design system", "is my pride & joy"],
  reveal: reveal(0, 570.19, 578.87, EASE_OUT),
};

// Static in the design; given the same word reveal as the others, the right note a beat behind the left.
export const AIPDX_NOTES: { left: MarginNote; right: MarginNote } = {
  left: {
    lines: ["I started AIPDX", "with one of my best friends,", "along the way I have met", "so many thoughtful", "and curious minds!"],
    reveal: reveal(0, 300, 305, EASE_OUT),
  },
  right: {
    lines: ["Portland has something", "unique to add to this moment!"],
    reveal: reveal(600, 300, 305, EASE_OUT),
  },
};

// Work page, Chapter 02 — in the left margin above the AI projects (Figma 505:20346).
export const OBLIGATORY_AI_NOTE: MarginNote = {
  lines: ["Obligatory AI projects!"],
  reveal: reveal(0, 300, 305, EASE_OUT),
};

export const MAKING_NOTE: MarginNote = {
  lines: ["I never want to lose track", "of the craft, of where I started.", "At the end of the day, I am a designer."],
  reveal: reveal(0, 190.36, 192.77, "linear"),
};
