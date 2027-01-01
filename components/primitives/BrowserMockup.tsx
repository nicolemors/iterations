import Image from "next/image";
import styles from "./BrowserMockup.module.css";

interface BrowserMockupProps {
  url: string;
  screenshotSrc?: string;
  screenshotAlt: string;
  screenshotWidth: number;
  screenshotHeight: number;
}

/** The fake browser-window chrome wrapping a project screenshot. Identical wrapper reused across Chapter 01's case-study teasers. */
export function BrowserMockup({ url, screenshotSrc, screenshotAlt, screenshotWidth, screenshotHeight }: BrowserMockupProps) {
  return (
    <div className={styles.window}>
      <div className={styles.header}>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative chrome icon, not optimized content */}
        <img className={styles.dots} src="/assets/svg/browser-chrome-dots.svg" alt="" aria-hidden="true" />
        <div className={styles.urlBar}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.lock} src="/assets/svg/browser-chrome-lock.svg" alt="" aria-hidden="true" />
          <span>{url}</span>
        </div>
        <div className={styles.spacer} />
      </div>
      <div className={styles.body}>
        {screenshotSrc ? (
          <Image
            className={styles.screenshot}
            src={screenshotSrc}
            alt={screenshotAlt}
            width={screenshotWidth}
            height={screenshotHeight}
            sizes="(max-width: 900px) 90vw, 340px"
          />
        ) : (
          <div className={styles.screenshotEmpty} />
        )}
      </div>
    </div>
  );
}
