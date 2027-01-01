// Raw Notion REST wrapper. No SDK dependency, no JSX, no React import —
// everything under lib/notion/ is pure data so presentational components can
// never reach past it to call Notion directly.

const NOTION_VERSION = "2025-09-03";
const BASE = "https://api.notion.com/v1";

// Indirect lookup, not `process.env.NOTION_TOKEN` directly: Vercel "Sensitive"
// env vars aren't available at `next build` time, and a literal reference
// gets statically inlined to `undefined` at build. Reading through a keyed
// helper defers the lookup to request time instead.
function env(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
}

/** Fail-soft check so pages can render an empty state instead of crashing when NOTION_TOKEN isn't set (e.g. local dev). */
export function isNotionConfigured(): boolean {
  return Boolean(process.env.NOTION_TOKEN);
}

interface NotionListResponse<T> {
  results: T[];
  has_more: boolean;
  next_cursor: string | null;
}

// No explicit `cache: "no-store"` here: this project runs with Next's Cache
// Components model (`cacheComponents: true` in next.config.ts), where nothing
// is cached by default — you opt IN to caching per-scope with "use cache".
// That's exactly what we want anyway, since Notion's `file`-type image URLs
// are short-lived signed S3 links that must never be served stale.
async function notionFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env("NOTION_TOKEN")}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Notion API ${res.status} on ${path}: ${text}`);
  }
  return res.json() as Promise<T>;
}

/** Query a Notion data source, paginating until every result is collected. */
export async function queryDataSource<T>(dataSourceId: string, body: Record<string, unknown> = {}): Promise<T[]> {
  const results: T[] = [];
  let cursor: string | undefined;
  do {
    const page = await notionFetch<NotionListResponse<T>>(`/data_sources/${dataSourceId}/query`, {
      method: "POST",
      body: JSON.stringify({ ...body, start_cursor: cursor }),
    });
    results.push(...page.results);
    cursor = page.has_more ? (page.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return results;
}

/** Fetch every child block of a block (or page) id, paginating as needed. */
export async function getBlockChildren<T>(blockId: string): Promise<T[]> {
  const results: T[] = [];
  let cursor: string | undefined;
  do {
    const qs = new URLSearchParams({ page_size: "100" });
    if (cursor) qs.set("start_cursor", cursor);
    const page = await notionFetch<NotionListResponse<T>>(`/blocks/${blockId}/children?${qs}`);
    results.push(...page.results);
    cursor = page.has_more ? (page.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return results;
}
