import typeStyles from "@/styles/type.module.css";
import styles from "./LoomEmbed.module.css";

interface LoomEmbedProps {
  /** The id at the end of the Loom share link (loom.com/share/<id>). */
  id: string;
  heading: string;
  /** What the video is, for its frame's accessible name. */
  title: string;
}

/** A Loom walkthrough at the end of a case study, under its own heading. */
export function LoomEmbed({ id, heading, title }: LoomEmbedProps) {
  return (
    <section>
      <h2 className={`${typeStyles.headingProject} ${styles.heading}`}>{heading}</h2>
      <div className={styles.frame}>
        <iframe
          src={`https://www.loom.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
}
