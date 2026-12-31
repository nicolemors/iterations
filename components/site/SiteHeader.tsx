import Link from "next/link";
import { AnimatedVine } from "@/components/primitives/AnimatedVine";
import { BandMorph, BAND_MORPH_TYPES } from "@/components/primitives/BandMorph";
import { SiteNav } from "./SiteNav";
import styles from "./SiteHeader.module.css";

export type SiteHeaderVariant = "bar" | "centered";

interface SiteHeaderProps {
  /**
   * "bar": wordmark left, nav right (Figma 360:243).
   * "centered": wordmark centered with a vine either side and the nav
   * beneath it (the Work page, Figma 501:18048).
   */
  variant?: SiteHeaderVariant;
}

/** Green band on every page but the homepage, whose hero carries its own nav. */
export function SiteHeader({ variant = "bar" }: SiteHeaderProps) {
  const centered = variant === "centered";
  return (
    // Pairs with the homepage hero: arriving from its nav, the hero closes up
    // into this band, and the wordmark link reverses it (see BandMorph).
    <BandMorph part="band">
      <header className={`${styles.header} ${centered ? styles.centered : ""}`} data-site-header>
        <div className={styles.inner}>
          <Link className={styles.brand} href="/" transitionTypes={BAND_MORPH_TYPES}>
            <BandMorph part="eyebrow">
              <span className={styles.eyebrow}>Iterations of</span>
            </BandMorph>
            <BandMorph part="wordmark">
              {/* eslint-disable-next-line @next/next/no-img-element -- wordmark, rendered from an SVG export */}
              <img className={styles.wordmark} src="/assets/svg/wordmark.svg" alt="J. Nicole Mors" />
            </BandMorph>
            {centered && (
              <>
                <AnimatedVine className={`${styles.vine} ${styles.vineLeft}`} />
                <AnimatedVine className={`${styles.vine} ${styles.vineRight}`} delayMs={350} />
              </>
            )}
          </Link>
          <SiteNav className={styles.nav} />
        </div>
      </header>
    </BandMorph>
  );
}
