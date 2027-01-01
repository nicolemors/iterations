import { connection } from "next/server";
import { getBlockChildren, isNotionConfigured, queryDataSource } from "./client";
import { mapBlocks } from "./mapBlocks";
import { dateProp, richText, select, title } from "./properties";
import type { RawNotionBlock, RawPage, WritingPost } from "./types";
import { slugify } from "@/lib/slugify";

const WRITING_DATA_SOURCE_ID = process.env.NOTION_WRITING_DATABASE_ID || "d8f13f576b2c448a8b6ba3a88e095f82";

function mapWritingPage(page: RawPage): WritingPost {
  return {
    id: page.id,
    // A post with an empty Slug in Notion still needs an address: one is made from its title.
    slug: richText(page, "Slug").trim() || slugify(title(page, "Name")),
    name: title(page, "Name"),
    category: select(page, "Category"),
    hero: richText(page, "Hero"),
    summary: richText(page, "Summary"),
    publishedDate: dateProp(page, "Published Date"),
    content: [],
  };
}

export async function getAllWriting(): Promise<WritingPost[]> {
  // See the matching comment in lib/notion/work.ts getAllWork().
  await connection();
  if (!isNotionConfigured()) return [];
  const pages = await queryDataSource<RawPage>(WRITING_DATA_SOURCE_ID, {
    filter: { property: "Status", select: { equals: "Published" } },
    sorts: [{ timestamp: "created_time", direction: "descending" }],
  });
  return pages.map(mapWritingPage).sort(byPublishedDate);
}

/**
 * Newest Published Date first; posts without one go last. Sorted here rather
 * than by Notion, whose placement of empty dates isn't something to rely on.
 * The sort is stable, so undated posts keep Notion's newest-created-first order.
 */
function byPublishedDate(a: WritingPost, b: WritingPost): number {
  if (!a.publishedDate || !b.publishedDate) return Number(!a.publishedDate) - Number(!b.publishedDate);
  return b.publishedDate.localeCompare(a.publishedDate);
}

export async function getWritingBySlug(slug: string): Promise<WritingPost | null> {
  const all = await getAllWriting();
  const match = all.find((w) => w.slug === slug);
  if (!match) return null;
  const rawBlocks = await getBlockChildren<RawNotionBlock>(match.id);
  const content = await mapBlocks(rawBlocks);
  return { ...match, content };
}
