// Small pure extractors for pulling typed values out of a Notion page's
// `properties` object. Shared by work.ts and writing.ts.

import type { RawPage, RawProperty, RichTextSegment } from "./types";

function prop(page: RawPage, name: string): RawProperty | undefined {
  return page.properties[name];
}

export function title(page: RawPage, name: string): string {
  const p = prop(page, name);
  return p?.type === "title" ? p.title.map((t) => t.plain_text).join("") : "";
}

export function richText(page: RawPage, name: string): string {
  const p = prop(page, name);
  return p?.type === "rich_text" ? p.rich_text.map((t) => t.plain_text).join("") : "";
}

export function select(page: RawPage, name: string): string {
  const p = prop(page, name);
  return p?.type === "select" ? (p.select?.name ?? "") : "";
}

export function multiSelect(page: RawPage, name: string): string[] {
  const p = prop(page, name);
  return p?.type === "multi_select" ? p.multi_select.map((o) => o.name) : [];
}

export function numberProp(page: RawPage, name: string, fallback: number): number {
  const p = prop(page, name);
  return p?.type === "number" && typeof p.number === "number" ? p.number : fallback;
}

export function dateProp(page: RawPage, name: string): string | null {
  const p = prop(page, name);
  return p?.type === "date" ? (p.date?.start ?? null) : null;
}

/** Flatten a Notion rich_text array into the presentation-facing segment shape. */
export function mapRichText(rich: { plain_text: string; href: string | null; annotations: { bold: boolean; italic: boolean } }[]): RichTextSegment[] {
  return rich.map((t) => ({
    text: t.plain_text,
    bold: t.annotations.bold,
    italic: t.annotations.italic,
    href: t.href,
  }));
}
