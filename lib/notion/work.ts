import { connection } from "next/server";
import { getBlockChildren, isNotionConfigured, queryDataSource } from "./client";
import { mapBlocks } from "./mapBlocks";
import { multiSelect, numberProp, richText, select, title } from "./properties";
import type { RawNotionBlock, RawPage, WorkItem, WorkStatus } from "./types";

// Non-secret data source id (same default used by the previous site; an env
// var still wins if this ever needs to point elsewhere).
const WORK_DATA_SOURCE_ID = process.env.NOTION_WORK_DATABASE_ID || "76768699cfc849dc92bf7177860c9639";

// Statuses the site reads at all. "Draft" (or anything else) is left out of
// the query, so a draft never reaches a page, a payload or a URL.
const VISIBLE_STATUSES: WorkStatus[] = ["Published", "Coming Soon"];

function mapWorkPage(page: RawPage): WorkItem {
  const status = select(page, "Status") === "Coming Soon" ? "Coming Soon" : "Published";
  // A Coming Soon item carries only what its card shows; the case study's
  // details stay in Notion until it's published.
  const cardOnly = status === "Coming Soon";
  return {
    id: page.id,
    slug: richText(page, "Slug"),
    name: title(page, "Name"),
    status,
    order: numberProp(page, "Order", 999),
    eyebrow: richText(page, "Eyebrow"),
    hero: richText(page, "Hero"),
    summary: richText(page, "Summary"),
    role: cardOnly ? "" : richText(page, "Role"),
    org: cardOnly ? "" : richText(page, "Org"),
    timeline: cardOnly ? "" : richText(page, "Timeline"),
    scope: cardOnly ? "" : richText(page, "Scope"),
    tags: cardOnly ? [] : multiSelect(page, "Tags"),
    content: [],
  };
}

/** Only Published items have a public case study. */
export function isPublished(item: Pick<WorkItem, "status">): boolean {
  return item.status === "Published";
}

/** The case study's URL, or undefined for a Coming Soon item (its card isn't a link). */
export function workHref(item: Pick<WorkItem, "slug" | "status">): string | undefined {
  return isPublished(item) ? `/work/${item.slug}` : undefined;
}

export async function getAllWork(): Promise<WorkItem[]> {
  // Opts this route into request-time rendering under Next's Cache
  // Components model — the equivalent of the old `dynamic = "force-dynamic"`.
  // Required here, not optional: Notion's `file`-type image URLs are
  // short-lived signed S3 links that must never be served from a stale
  // prerender.
  await connection();
  if (!isNotionConfigured()) return [];
  const pages = await queryDataSource<RawPage>(WORK_DATA_SOURCE_ID, {
    filter: { or: VISIBLE_STATUSES.map((status) => ({ property: "Status", select: { equals: status } })) },
    sorts: [{ property: "Order", direction: "ascending" }],
  });
  return pages.map(mapWorkPage);
}

/**
 * URL of the first image in a Work page's body, used as its list thumbnail.
 * Never for a Coming Soon item: its body (and so its imagery) isn't public yet.
 */
export async function getFirstImageUrl(item: Pick<WorkItem, "id" | "status">): Promise<string | undefined> {
  if (!isPublished(item)) return undefined;
  const blocks = await getBlockChildren<RawNotionBlock>(item.id);
  const [image] = await mapBlocks(blocks.filter((b) => b.type === "image").slice(0, 1));
  return image?.type === "image" ? image.url : undefined;
}

/** A Published item with its case study body; null for anything else, including Coming Soon (so its URL 404s). */
export async function getWorkBySlug(slug: string): Promise<WorkItem | null> {
  const all = await getAllWork();
  const match = all.find((w) => w.slug === slug && isPublished(w));
  if (!match) return null;
  const rawBlocks = await getBlockChildren<RawNotionBlock>(match.id);
  const content = await mapBlocks(rawBlocks);
  return { ...match, content };
}
