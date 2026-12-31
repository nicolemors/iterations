import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { getAllWork, getFirstImageUrl } from "@/lib/notion/work";
import type { WorkItem } from "@/lib/notion/types";
import { WORK_CHAPTERS, WORK_INTRO, type WorkChapter } from "@/lib/workPage";
import { WORK_SCREENSHOTS } from "@/lib/workImages";
import { SiteContent } from "@/components/site/SiteChrome";
import { PageIntro } from "@/components/site/PageIntro";
import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { WorkEntry, type WorkEntryImage } from "@/components/work/WorkEntry";
import { BookShelf } from "@/components/home/doodles/BookShelf";
import { HandNote } from "@/components/home/doodles/HandNote";
import { OBLIGATORY_AI_NOTE } from "@/components/home/doodles/notes";
import typeStyles from "@/styles/type.module.css";
import styles from "./page.module.css";

// Figma node 501:18047. Every project's type, title, intro and lede come
// from its page in the Notion Work database (Eyebrow / Name / Hero /
// Summary); the chapter framing copy lives in lib/workPage.ts. Which project
// fills which slot is art direction, so it's spelled out by slug below.

// See the matching comment in app/page.tsx.
export const instant = false;

export const metadata: Metadata = {
  title: "Work",
  description: WORK_INTRO,
};

const SLUGS = {
  myDriveway: "my-driveway",
  sequoia: "sequoia",
  search: "natural-language-search",
  declineToDeal: "decline-to-deal",
  aiWithAJob: "ai-integration",
  performanceDashboard: "performance-dashboard-ai",
  aiPortland: "ai-portland-website",
  segmentBuilder: "segment-builder",
} as const;

type Entry = { item: WorkItem; image?: WorkEntryImage };

/** The case study's first Notion image, else a local screenshot, else none (an empty toned frame). */
async function loadEntry(all: WorkItem[], slug: string): Promise<Entry | null> {
  const item = all.find((w) => w.slug === slug);
  if (!item) {
    if (process.env.NODE_ENV !== "production") console.warn(`[work] No published Work item with slug "${slug}" — leaving its slot out.`);
    return null;
  }
  const local = WORK_SCREENSHOTS[slug];
  // A local video or finished card is deliberate art direction, so it beats the Notion thumbnail (and skips fetching it).
  const notionImage = local?.video || local?.fill ? undefined : await getFirstImageUrl(item);
  const image = notionImage ? { src: notionImage } : local;
  return { item, image };
}

function ChapterHead({ chapter, id, on, italic, className = "" }: { chapter: WorkChapter; id: string; on?: "light" | "dark"; italic?: boolean; className?: string }) {
  return (
    <header className={className}>
      <RevealOnScroll>
        <ChapterLabel as="h2" id={id} number={chapter.number} name={chapter.name} on={on} />
        <p className={`${typeStyles.textDek} ${styles.dek} ${italic ? styles.dekItalic : ""}`}>{chapter.dek}</p>
      </RevealOnScroll>
    </header>
  );
}

/**
 * A plant drawing: a still placeholder exported from the Figma wireframe, or
 * the final animated SVG (which carries its own looping CSS animation, so it
 * goes in a plain <img>). Decorative, so hidden from assistive tech.
 */
function Plant({ src, width, height, className }: { src: string; width: number; height: number; className?: string }) {
  if (src.endsWith(".svg")) {
    // eslint-disable-next-line @next/next/no-img-element -- self-animating SVG; next/image would rasterise it
    return <img className={`${styles.plant} ${className ?? ""}`} src={src} alt="" width={width} height={height} />;
  }
  return <Image className={`${styles.plant} ${className ?? ""}`} src={src} alt="" aria-hidden="true" width={width} height={height} sizes="450px" />;
}

/**
 * The spider plant standing on the Community band: its pot sits on the band's
 * top edge and the leaves that hang over the edge are drawn in white. The
 * same animated SVG is layered twice (both play in step), each clipped to
 * its side of the edge. `edge` is where the pot's base is, as a percentage
 * of the drawing's height.
 */
function PlantOnBand({ src, width, height, edge, className }: { src: string; width: number; height: number; edge: number; className?: string }) {
  return (
    <span className={`${styles.plant} ${styles.plantOnBand} ${className ?? ""}`} style={{ "--edge": `${edge}%` } as CSSProperties} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- self-animating SVG; next/image would rasterise it */}
      <img src={src} alt="" width={width} height={height} />
      {/* eslint-disable-next-line @next/next/no-img-element -- as above */}
      <img src={src} alt="" width={width} height={height} />
    </span>
  );
}

export default async function WorkPage() {
  const all = await getAllWork();
  const e = Object.fromEntries(await Promise.all(Object.entries(SLUGS).map(async ([key, slug]) => [key, await loadEntry(all, slug)]))) as Record<
    keyof typeof SLUGS,
    Entry | null
  >;

  return (
    <SiteContent>
      <PageIntro title="Work" intro={WORK_INTRO} />

      {all.length === 0 && <p className={styles.empty}>No published work found. Check NOTION_TOKEN is configured.</p>}

      {/* Chapter 01 — Systems: Sequoia large on the left, read first; the chapter head and a small My Driveway on the right. */}
      <section className={`${styles.chapter} ${styles.grid12} ${styles.systems}`} aria-labelledby="chapter-systems">
        <ChapterHead chapter={WORK_CHAPTERS.systems} id="chapter-systems" italic className={`${styles.systemsHead} ${styles.right}`} />
        {e.sequoia && <WorkEntry {...e.sequoia} layout="stacked" aspect="468 / 300" tone="green" className={styles.sequoia} />}
        {e.myDriveway && <WorkEntry {...e.myDriveway} layout="beside" aspect="241 / 238" frame="browser" className={`${styles.myDriveway} ${styles.right} ${styles.besideOnGrid}`} />}
      </section>

      {/* Chapter 02 — Products: cols 1–5 and 6–10 of the 12-column grid, Search first. */}
      <section className={`${styles.chapter} ${styles.products}`} aria-labelledby="chapter-products">
        {/* Decorative. Reduced-motion visitors get the last frame as a still, since a GIF can't be paused. */}
        <picture className={styles.books}>
          <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/doodles/books-standing-still.png" />
          <img src="/assets/doodles/books-standing.gif" alt="" width={240} height={210} />
        </picture>
        <ChapterHead chapter={WORK_CHAPTERS.products} id="chapter-products" italic className={styles.centeredHead} />
        <div className={`${styles.grid12} ${styles.productsGrid}`}>
          {e.search && (
            <div className={`${styles.noteAnchor} ${styles.left}`}>
              <HandNote {...OBLIGATORY_AI_NOTE} className={styles.atAiNote} />
              <WorkEntry {...e.search} layout="beside" aspect="241 / 238" frame="browser" className={styles.besideOnGrid} />
            </div>
          )}
          {e.declineToDeal && <WorkEntry {...e.declineToDeal} layout="beside" aspect="241 / 238" frame="browser" className={`${styles.right} ${styles.besideOnGrid}`} />}
          {e.aiWithAJob && <WorkEntry {...e.aiWithAJob} layout="beside" aspect="241 / 238" frame="browser" className={`${styles.left} ${styles.besideOnGrid}`} />}
          {e.performanceDashboard && <WorkEntry {...e.performanceDashboard} layout="beside" aspect="241 / 238" frame="browser" className={`${styles.right} ${styles.besideOnGrid}`} />}
        </div>
      </section>

      {/* Chapter 03 — Community: the near-black change of pace. */}
      <section className={styles.community} aria-labelledby="chapter-community">
        <PlantOnBand src="/assets/svg/spider-plant.svg" width={328} height={283} edge={84.5} className={styles.plantPotted} />
        <Plant src="/assets/svg/hanging-plant.svg" width={300} height={316} className={styles.plantHanging} />
        <div className={`${styles.communityInner} ${styles.grid12}`}>
          <ChapterHead chapter={WORK_CHAPTERS.community} id="chapter-community" on="dark" className={styles.centeredHead} />
          {/* The frame takes the video's own shape, so its browser bar and phone aren't cropped. */}
          {e.aiPortland && <WorkEntry {...e.aiPortland} layout="beside" aspect="960 / 704" on="dark" className={styles.aiPortland} />}
        </div>
        <BookShelf className={styles.atShelf} />
      </section>

      {/* Chapter 04 — Earlier: Segment Builder on the left at Sequoia's width (image over copy), the big plant out to the right edge. */}
      <section className={`${styles.chapter} ${styles.grid12} ${styles.earlier}`} aria-labelledby="chapter-earlier">
        <ChapterHead chapter={WORK_CHAPTERS.earlier} id="chapter-earlier" className={`${styles.earlierHead} ${styles.left}`} />
        {e.segmentBuilder && <WorkEntry {...e.segmentBuilder} layout="stacked" aspect="1496 / 932" className={styles.segmentBuilder} />}
        <Plant src="/assets/svg/big-plant.svg" width={490} height={576} className={styles.plantMonstera} />
      </section>
    </SiteContent>
  );
}
