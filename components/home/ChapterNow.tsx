import Image from "next/image";
import Link from "next/link";
import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { BrowserMockup } from "@/components/primitives/BrowserMockup";
import { PillLink } from "@/components/primitives/PillLink";
import { TextLink } from "@/components/primitives/TextLink";
import { ComingSoonLabel } from "@/components/primitives/ComingSoonLabel";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import typeStyles from "@/styles/type.module.css";
import { HandNote } from "./doodles/HandNote";
import { LITHIA_NOTE, type MarginNote } from "./doodles/notes";
import doodleStyles from "./doodles/doodles.module.css";
import styles from "./ChapterNow.module.css";

export interface ProjectTeaser {
  heading: string;
  paragraphs: string[];
  /** The case study; omitted for a Coming Soon project, whose teaser isn't a link. */
  href?: string;
  /** Omitted when no screenshot exists yet; the mockup renders an empty frame. */
  screenshotSrc?: string;
  screenshotAlt: string;
  screenshotWidth: number;
  screenshotHeight: number;
  /** Handwritten note out to the right of the heading. */
  marginNote?: MarginNote;
}

interface ChapterNowProps {
  number: string;
  name: string;
  heading: string;
  dek: string;
  body: string[];
  /** Phone screenshot that already includes the device frame. */
  phoneSrc: string;
  /** Laid out 3-up. */
  projects: ProjectTeaser[];
}

/**
 * Chapter 01 — Now: Lithia & Driveway. Two-column intro + phone mockup, then
 * the case-study teasers. The teasers are rendered inline rather than
 * factored into a "ProjectTeaser" component — they all come from the one map
 * below, so there's only a single call site (see the component-structure plan).
 */
export function ChapterNow({ number, name, heading, dek, body, phoneSrc, projects }: ChapterNowProps) {
  return (
    <section className={styles.section} aria-label="Chapter 01, Now">
      <div className={styles.intro}>
        <RevealOnScroll>
          <ChapterLabel number={number} name={name} />
          <h2 className={`${typeStyles.headingSection} ${styles.heading}`}>{heading}</h2>
          <p className={`${typeStyles.textDek} ${styles.dek}`}>{dek}</p>
          {body.map((paragraph) => (
            <p key={paragraph} className={`${typeStyles.textBody} ${styles.body}`}>
              {paragraph}
            </p>
          ))}
          <p className={styles.cta}>
            <PillLink href="/work">See my work</PillLink>
          </p>
          <HandNote {...LITHIA_NOTE} className={doodleStyles.atLithia} />
        </RevealOnScroll>
        <RevealOnScroll>
          {/* The screenshot carries its own device frame, so no PhoneMockup around it. */}
          <div className={styles.phone}>
            <Image src={phoneSrc} alt="The Driveway mobile homepage, with a plain-language car search at the top" width={303} height={581} unoptimized />
          </div>
        </RevealOnScroll>
      </div>

      <div className={styles.teasers}>
        {projects.map(({ heading: projectHeading, paragraphs, href, screenshotSrc, screenshotAlt, screenshotWidth, screenshotHeight, marginNote }) => (
          <RevealOnScroll key={projectHeading}>
            <div className={styles.teaser}>
              <div className={styles.teaserMedia}>
                {/* Same destination as "Read the case study", so kept out of the tab order. */}
                {(() => {
                  const mockup = (
                    <BrowserMockup
                      url="driveway.com"
                      screenshotSrc={screenshotSrc}
                      screenshotAlt={screenshotAlt}
                      screenshotWidth={screenshotWidth}
                      screenshotHeight={screenshotHeight}
                    />
                  );
                  return href ? (
                    <Link className={styles.teaserImage} href={href} tabIndex={-1} aria-hidden="true">
                      {mockup}
                    </Link>
                  ) : (
                    <div className={styles.teaserImageStatic}>{mockup}</div>
                  );
                })()}
                {marginNote && <HandNote {...marginNote} className={doodleStyles.atSequoia} />}
              </div>
              <h3 className={`${typeStyles.textDek} ${styles.teaserHeading}`}>{projectHeading}</h3>
              <div className={styles.teaserBody}>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className={typeStyles.textBody}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <p>{href ? <TextLink href={href}>Read the case study</TextLink> : <ComingSoonLabel />}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
