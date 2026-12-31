import type { Metadata } from "next";
import { getAllWriting } from "@/lib/notion/writing";
import { SiteContent } from "@/components/site/SiteChrome";
import { PageIntro } from "@/components/site/PageIntro";
import { WRITING_INTRO } from "@/lib/pageIntros";
import { WritingListItem } from "@/components/writing/WritingListItem";
import styles from "./page.module.css";

// Figma node 565:2636: the intro and list on a dust-tinted sheet, clipped at
// the top-left with a flag on the first row, hand-drawn rules between rows,
// and a book stack, pen and Gary at his laptop on the footer's top edge.
// The drawings are the animated SVGs in public/assets/svg, used in plain
// <img>s (next/image would rasterise them and stop their animation).

// See the matching comment in app/page.tsx.
export const instant = false;

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on design systems, failure, and building things that last, from Nicole Mors.",
};

/* eslint-disable @next/next/no-img-element -- self-animating, decorative SVGs */
const footerEdge = (
  <>
    <img className={`${styles.art} ${styles.books}`} src="/assets/svg/book%20stack.svg" alt="" width={332} height={276} />
    <img className={`${styles.art} ${styles.pen}`} src="/assets/svg/pen.svg" alt="" width={148} height={34} />
    <img className={`${styles.art} ${styles.gary}`} src="/assets/svg/Gary%20works.svg" alt="" width={248} height={287} />
  </>
);

export default async function WritingIndexPage() {
  const posts = await getAllWriting();

  return (
    <SiteContent footerGary={false} footerEdge={footerEdge}>
      <div className={styles.sheet}>
        <img className={styles.clip} src="/assets/svg/clip.svg" alt="" width={83} height={29} aria-hidden="true" />
        <PageIntro title="Writing" intro={WRITING_INTRO} className={styles.intro} />
        <section className={styles.list}>
          {posts.length > 0 && (
            <img className={`${styles.art} ${styles.flag}`} src="/assets/svg/flag.svg" alt="" width={100} height={47} aria-hidden="true" />
          )}
          <ul className={styles.items}>
            {posts.map((post, i) => (
              <WritingListItem key={post.id} item={post} index={i} />
            ))}
          </ul>
          {posts.length === 0 && <p className={styles.empty}>No published posts found. Check NOTION_TOKEN is configured.</p>}
        </section>
      </div>
    </SiteContent>
  );
}
/* eslint-enable @next/next/no-img-element */
