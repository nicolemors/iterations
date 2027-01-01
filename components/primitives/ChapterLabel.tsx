import styles from "./ChapterLabel.module.css";

interface ChapterLabelProps {
  number?: string;
  /** Replaces "Chapter 0X" for sections outside the numbering, e.g. "Afterword". */
  prefix?: string;
  name: string;
  /** Which background this label sits on — most chapters are on white (dark text, the default); chapters 00 and 02 sit on dark bands. */
  on?: "light" | "dark";
  /** "h2" where the label is the section's heading (the Work page); a plain eyebrow otherwise. */
  as?: "p" | "h2";
  id?: string;
}

/** The "CHAPTER 0X · NAME" eyebrow — Figma's Heading/Chapter text style. */
export function ChapterLabel({ number, prefix, name, on = "light", as: Tag = "p", id }: ChapterLabelProps) {
  return (
    <Tag id={id} className={`${styles.label} ${on === "dark" ? styles.onDark : ""}`}>
      {prefix ?? `Chapter ${number}`} · {name}
    </Tag>
  );
}
