import typeStyles from "@/styles/type.module.css";
import styles from "./PageIntro.module.css";

/**
 * The centred title and intro line that opens Work, About and Writing
 * (the Work page, Figma 501:18047, is the model). The page's only h1.
 */
export function PageIntro({ title, intro, className = "" }: { title: string; intro: string; className?: string }) {
  return (
    <section className={`${styles.intro} ${className}`}>
      <h1 className={typeStyles.headingSection}>{title}</h1>
      <p className={`${typeStyles.textDek} ${styles.line}`}>{intro}</p>
    </section>
  );
}
