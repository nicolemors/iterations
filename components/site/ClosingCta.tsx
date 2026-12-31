import Image from "next/image";
import type { ReactNode } from "react";
import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import typeStyles from "@/styles/type.module.css";
import styles from "./ClosingCta.module.css";

interface Contact {
  label: string;
  href: string;
}

interface ClosingCtaProps {
  prefix: string;
  name: string;
  heading: string;
  paragraphs: string[];
  ctaHeading: string;
  portraitSrc: string;
  portraitAlt: string;
  contacts: Contact[];
  /** Phrases in the body copy to turn into links, e.g. { "a good book": goodreads }. */
  phraseLinks?: Record<string, string>;
  /** A margin drawing positioned against the copy column (e.g. Gary's head). */
  doodle?: ReactNode;
}

/** Splits a paragraph around any phrase in `links`, wrapping each match in an external link. */
function linkPhrases(text: string, links: Record<string, string> = {}): ReactNode[] {
  const phrases = Object.keys(links);
  if (phrases.length === 0) return [text];
  const pattern = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return text.split(pattern).map((part, i) =>
    links[part] ? (
      <a key={i} href={links[part]} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/**
 * Afterword + closing CTA — full-bleed pink band, using the same label/heading/body stack as the chapters.
 * Its id is the target of the nav's About link (see NAV_LINKS).
 */
export function ClosingCta({ prefix, name, heading, paragraphs, ctaHeading, portraitSrc, portraitAlt, contacts, phraseLinks, doodle }: ClosingCtaProps) {
  return (
    <section id="about" className={styles.section} aria-label={`${prefix}, ${name}`}>
      <RevealOnScroll>
        <div className={styles.grid}>
          <Image className={styles.portrait} src={portraitSrc} alt={portraitAlt} width={1015} height={678} sizes="(max-width: 700px) 260px, 380px" />
          <div className={styles.copy}>
            {doodle}
            <ChapterLabel prefix={prefix} name={name} />
            <h2 className={`${typeStyles.headingProject} ${styles.heading}`}>{heading}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className={`${typeStyles.textBody} ${styles.body}`}>
                {linkPhrases(paragraph, phraseLinks)}
              </p>
            ))}
            <h3 className={`${typeStyles.textDek} ${styles.ctaHeading}`}>{ctaHeading}</h3>
            <div className={styles.contacts}>
              {contacts.map((contact) => (
                <a key={contact.label} href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  {contact.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
