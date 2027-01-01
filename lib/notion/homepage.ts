import { cache } from "react";
import { connection } from "next/server";
import { getBlockChildren, isNotionConfigured } from "./client";
import { mapBlocks } from "./mapBlocks";
import type { HomeChapter, RawNotionBlock, RichTextSegment } from "./types";

// Non-secret page id, same pattern as the Work/Writing data sources.
const HOMEPAGE_PAGE_ID = process.env.NOTION_HOMEPAGE_PAGE_ID || "3ea4763d5e328132be88d9e41f81e6b4";

function plainText(segments: RichTextSegment[]): string {
  return segments
    .map((s) => s.text)
    .join("")
    .trim()
    .replace(/'/g, "’");
}

/**
 * The page is authored as a plain outline: heading_2 "Chapter 01 · Now" (or
 * "Closing") opens a chapter, heading_3 opens a section inside it, and
 * paragraphs belong to whichever of those came last.
 */
// Wrapped in cache() so the homepage body and the site footer share one fetch per request.
export const getHomepageContent = cache(async (): Promise<HomeChapter[]> => {
  // See the matching comment in work.ts.
  await connection();
  if (!isNotionConfigured()) return [];

  const blocks = await mapBlocks(await getBlockChildren<RawNotionBlock>(HOMEPAGE_PAGE_ID));
  const chapters: HomeChapter[] = [];

  for (const block of blocks) {
    if (block.type !== "heading_2" && block.type !== "heading_3" && block.type !== "paragraph") continue;
    const text = plainText(block.text);
    if (!text) continue;

    if (block.type === "heading_2") {
      const [, prefix = "", name = text] = text.match(/^(.+?) · (.+)$/) ?? [];
      const number = prefix.match(/^Chapter (\d+)$/)?.[1] ?? "";
      chapters.push({ prefix, number, name, paragraphs: [], sections: [] });
      continue;
    }

    const chapter = chapters.at(-1);
    if (!chapter) continue;
    if (block.type === "heading_3") {
      chapter.sections.push({ heading: text, paragraphs: [] });
    } else {
      (chapter.sections.at(-1) ?? chapter).paragraphs.push(text);
    }
  }

  return chapters;
});
