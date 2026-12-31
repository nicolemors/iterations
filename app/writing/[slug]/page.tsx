import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWritingBySlug } from "@/lib/notion/writing";
import { SiteChrome } from "@/components/site/SiteChrome";
import { NotionBlocks } from "@/components/notion/NotionBlocks";
import type { NotionBlock } from "@/lib/notion/types";
import { getLatestYoutubeVideo, getYoutubeVideoId } from "@/lib/youtube";
import styles from "./page.module.css";

// No Figma frame for this page yet — honest-minimal: real Notion content,
// plain on-brand layout, no invented copy.

// See the matching comment in app/page.tsx.
export const instant = false;

// Posts whose YouTube video always shows a channel's newest upload: the last
// YouTube video block in the post is swapped for it (with its current title
// as the caption), so it never needs updating by hand. If YouTube can't be
// reached, the post shows the video set in Notion.
const LATEST_EPISODE: Record<string, string> = {
  // (Super)charged by AI, the AI Portland podcast.
  "the-accidental-podcaster": "https://www.youtube.com/@AIPortlandOrganizers",
};

async function withLatestEpisode(slug: string, blocks: NotionBlock[]): Promise<NotionBlock[]> {
  const channel = LATEST_EPISODE[slug];
  if (!channel) return blocks;
  const at = blocks.findLastIndex((b) => b.type === "video" && b.source === "external" && getYoutubeVideoId(b.url));
  if (at === -1) return blocks;
  const latest = await getLatestYoutubeVideo(channel);
  if (!latest) return blocks;
  const block = blocks[at] as Extract<NotionBlock, { type: "video" }>;
  const caption = latest.title ? [{ text: latest.title, bold: false, italic: false, href: null }] : block.caption;
  return blocks.map((b, i) => (i === at ? { ...block, url: `https://www.youtube.com/watch?v=${latest.id}`, caption } : b));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getWritingBySlug(slug);
  return { title: post?.name ?? "Writing" };
}

export default async function WritingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getWritingBySlug(slug);
  if (!post) notFound();

  const date = post.publishedDate
    ? new Date(post.publishedDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
    : null;

  return (
    <SiteChrome>
      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.meta}>
            {post.category}
            {date ? ` · Originally published ${date}` : ""}
          </p>
          <h1 className={styles.heading}>{post.name}</h1>
          {post.summary && <p className={styles.summary}>{post.summary}</p>}
        </header>
        <NotionBlocks blocks={await withLatestEpisode(slug, post.content)} showHeading1 />
      </article>
    </SiteChrome>
  );
}
