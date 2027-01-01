import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { TextLink } from "@/components/primitives/TextLink";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import typeStyles from "@/styles/type.module.css";
import { BooksStack } from "./doodles/BooksStack";
import { HandNote } from "./doodles/HandNote";
import { SleepyDog } from "./doodles/SleepyDog";
import type { MarginNote } from "./doodles/notes";
import doodleStyles from "./doodles/doodles.module.css";
import styles from "./ChapterBeforeEarlierWriting.module.css";

/** A named Work item plus a one-line description, e.g. "Segment Builder — Complex audience logic…". */
export interface WorkLine {
  name: string;
  description: string;
  /** The case study; omitted for a Coming Soon project, whose name isn't a link. */
  href?: string;
}

interface Column {
  number: string;
  name: string;
  heading: string;
  paragraphs: string[];
  workLines?: WorkLine[];
  link?: { href: string; label: string };
  /** Handwritten note in the space below the column's link. */
  marginNote?: MarginNote;
}

interface ChapterBeforeEarlierWritingProps {
  columns: Column[];
}

/**
 * Chapters 03 + 04 + 05 — Before / Earlier / Writing, kept as ONE component:
 * they share one grid (03 and 04 two-up, 05 full width below), not
 * independently stackable sections.
 */
export function ChapterBeforeEarlierWriting({ columns }: ChapterBeforeEarlierWritingProps) {
  return (
    <section className={styles.section} aria-label="Chapters 03 to 05, Before, Earlier and Writing">
      <div className={styles.grid}>
        {columns.map((column) => (
          <RevealOnScroll key={column.name}>
            <div className={styles.column}>
              <ChapterLabel number={column.number} name={column.name} />
              <h2 className={`${typeStyles.headingProject} ${styles.heading}`}>{column.heading}</h2>
              {column.paragraphs.map((paragraph) => (
                <p key={paragraph} className={`${typeStyles.textBody} ${styles.body}`}>
                  {paragraph}
                </p>
              ))}
              {column.workLines?.map((line) => (
                <p key={line.name} className={`${typeStyles.textBody} ${styles.workLine}`}>
                  {line.href ? <TextLink href={line.href}>{line.name}</TextLink> : line.name} — {line.description}
                </p>
              ))}
              {column.link && (
                <p className={styles.link}>
                  <TextLink href={column.link.href}>{column.link.label}</TextLink>
                  {column.marginNote && <HandNote {...column.marginNote} className={doodleStyles.atMaking} />}
                </p>
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>
      <BooksStack className={doodleStyles.atStack} />
      <SleepyDog className={doodleStyles.atDog} />
    </section>
  );
}
