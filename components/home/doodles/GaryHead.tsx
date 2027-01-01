import { PlayInView } from "./PlayInView";
import styles from "./doodles.module.css";

/** Figma 505:20226 — Gary (the dog) drawn as a head, with a slow hand-drawn line-boil wobble. */
export function GaryHead({ className = "" }: { className?: string }) {
  return (
    <PlayInView decorative className={`${styles.doodle} ${styles.gary} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/doodles/gary-head.svg" alt="" />
    </PlayInView>
  );
}
