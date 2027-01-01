import styles from "./ComingSoonLabel.module.css";

interface ComingSoonLabelProps {
  /** "dark" inverts the ink, for a card on a dark band. */
  on?: "light" | "dark";
  className?: string;
}

/** The hand-drawn "Coming Soon!" ribbon on a project card whose case study isn't public yet. */
export function ComingSoonLabel({ on = "light", className = "" }: ComingSoonLabelProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small hand-drawn tag, like the other doodles
    <img
      className={`${styles.label} ${on === "dark" ? styles.onDark : ""} ${className}`}
      src="/assets/images/coming-soon.png"
      alt="Coming soon"
      width={380}
      height={165}
    />
  );
}
