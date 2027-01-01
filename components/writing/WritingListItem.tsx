import type { CSSProperties } from "react";
import { MorphLink } from "@/components/site/MorphLink";
import type { WritingPost } from "@/lib/notion/types";
import styles from "./WritingListItem.module.css";

/**
 * The five hand-drawn rules from Figma 565:2636 (Vectors 581–585), one under
 * each row and repeated in order past the fifth. `dx` is how far each starts
 * from the row's left edge in the design, so the stack looks ruled by hand.
 */
const RULES = [
  { src: "/assets/svg/writing-rule-1.svg", dx: -5 },
  { src: "/assets/svg/writing-rule-2.svg", dx: -1 },
  { src: "/assets/svg/writing-rule-3.svg", dx: 0 },
  { src: "/assets/svg/writing-rule-4.svg", dx: -4 },
  { src: "/assets/svg/writing-rule-5.svg", dx: 0 },
] as const;

type Props = {
  item: Pick<WritingPost, "slug" | "name" | "category" | "publishedDate">;
  /** The row's position in the list, which picks its rule. */
  index: number;
};

export function WritingListItem({ item, index }: Props) {
  const date = item.publishedDate
    ? // Month and year only on the list; the post itself shows the full date.
      new Date(item.publishedDate).toLocaleDateString("en-US", { year: "numeric", month: "short", timeZone: "UTC" })
    : null;
  const rule = RULES[index % RULES.length]!;

  return (
    <li className={styles.item}>
      <MorphLink className={styles.link} href={`/writing/${item.slug}`}>
        <span className={styles.title}>{item.name}</span>
        <span className={styles.meta}>
          {item.category}
          {date ? ` · ${date}` : ""}
        </span>
      </MorphLink>
      {/* eslint-disable-next-line @next/next/no-img-element -- a decorative hairline; next/image would rasterise it */}
      <img className={styles.rule} src={rule.src} alt="" style={{ "--rule-dx": `${rule.dx}px` } as CSSProperties} />
    </li>
  );
}
