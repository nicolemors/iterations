import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { AnimatedVine } from "@/components/primitives/AnimatedVine";
import { BandMorph } from "@/components/primitives/BandMorph";
import { SiteNav } from "@/components/site/SiteNav";
import { BookShelf } from "./doodles/BookShelf";
import doodleStyles from "./doodles/doodles.module.css";
import styles from "./ChapterIntro.module.css";

interface ChapterIntroProps {
  number: string;
  name: string;
  /** The first paragraph renders as the italic quote, the rest as body copy. */
  paragraphs: string[];
}

/** Chapter 00 — Intro. Full-bleed green band: nav, wordmark, intro quote. */
export function ChapterIntro({ number, name, paragraphs }: ChapterIntroProps) {
  const [quote, ...body] = paragraphs;
  return (
    // The band, eyebrow and wordmark morph into the next page's header when
    // leaving by the nav below (see BandMorph).
    <BandMorph part="band">
      <section className={styles.hero} aria-label="Chapter 00, Intro">
        <div className={styles.topRow}>
          <ChapterLabel number={number} name={name} on="dark" />
          <SiteNav className={styles.nav} />
        </div>

        <div className={styles.mark}>
          <RevealOnScroll>
            <BandMorph part="eyebrow">
              <p className={styles.eyebrow}>Iterations of</p>
            </BandMorph>
            <BandMorph part="wordmark">
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative wordmark, rendered from an SVG export */}
              <img
                className={styles.wordmark}
                src="/assets/svg/wordmark.svg"
                alt="J. Nicole Mors"
              />
            </BandMorph>
          </RevealOnScroll>
          <AnimatedVine className={styles.vine} />
        </div>

        <RevealOnScroll>
          <div className={styles.copy}>
            <p className={styles.quote}>{quote}</p>
            {body.map((paragraph) => (
              <p key={paragraph} className={styles.body}>
                {paragraph}
              </p>
            ))}
          </div>
        </RevealOnScroll>

        <BookShelf className={doodleStyles.atHeroShelf} />
      </section>
    </BandMorph>
  );
}
