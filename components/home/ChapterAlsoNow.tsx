import Image from "next/image";
import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { PillLink } from "@/components/primitives/PillLink";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import typeStyles from "@/styles/type.module.css";
import { HandNote } from "./doodles/HandNote";
import { AIPDX_NOTES } from "./doodles/notes";
import doodleStyles from "./doodles/doodles.module.css";
import styles from "./ChapterAlsoNow.module.css";

interface ChapterAlsoNowProps {
  number: string;
  name: string;
  heading: string;
  paragraphs: string[];
  /** AI Portland's case study; omitted while it's Coming Soon, which hides the button. */
  href?: string;
  photoSrc: string;
  photoAlt: string;
}

/**
 * Chapter 02 — Also Now: AI Portland. Full-bleed black band + robot accent,
 * immediately followed by a full-bleed photo band (no gap).
 */
export function ChapterAlsoNow({ number, name, heading, paragraphs, href, photoSrc, photoAlt }: ChapterAlsoNowProps) {
  return (
    <section className={styles.section} aria-label="Chapter 02, Also Now">
      <RevealOnScroll>
        <div className={styles.inner}>
          <ChapterLabel number={number} name={name} on="dark" />
          <h2 className={`${typeStyles.headingSection} ${styles.heading}`}>{heading}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className={`${typeStyles.textBody} ${styles.body}`}>
              {paragraph}
            </p>
          ))}
          <p className={styles.cta}>
            {href && <PillLink href={href}>Learn more about AIPDX</PillLink>}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.robot} src="/assets/svg/robot-white.svg" alt="" aria-hidden="true" />
          <HandNote {...AIPDX_NOTES.left} className={doodleStyles.atAipdxLeft} />
          <HandNote {...AIPDX_NOTES.right} className={doodleStyles.atAipdxRight} />
        </div>
      </RevealOnScroll>
      <div className={styles.photo}>
        <Image src={photoSrc} alt={photoAlt} width={1600} height={900} sizes="100vw" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 65%" }} />
      </div>
    </section>
  );
}
