import { PlayInView } from "./PlayInView";
import styles from "./doodles.module.css";

/**
 * Figma 482:387 — a shelf of books whose leaning book falls upright, while
 * the whole drawing wobbles slightly like hand-drawn line boil.
 */
export function BookShelf({ className = "" }: { className?: string }) {
  return (
    <PlayInView decorative className={`${styles.doodle} ${styles.shelf} ${className}`}>
      <div className={styles.shelfLine}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/doodles/shelf.svg" alt="" />
      </div>
      <div className={styles.shelfBooks}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/doodles/books.svg" alt="" />
      </div>
      <div className={styles.slantBox}>
        <div className={styles.slantBook}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/doodles/book-slant.svg" alt="" />
        </div>
      </div>
    </PlayInView>
  );
}
