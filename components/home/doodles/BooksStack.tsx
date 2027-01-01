import { PlayInView } from "./PlayInView";
import styles from "./doodles.module.css";

/** Figma 482:9407 — a stack of books on the footer's top edge, with the same line-boil wobble as the shelf. */
export function BooksStack({ className = "" }: { className?: string }) {
  return (
    <PlayInView decorative className={`${styles.doodle} ${styles.stack} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/doodles/books-stack.svg" alt="" />
    </PlayInView>
  );
}
