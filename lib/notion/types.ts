// Presentation-facing types. Components import from here, never from the raw
// Notion API shapes below (those stay internal to lib/notion/).

/**
 * The Work database's Status. "Draft" items are never fetched, so they don't
 * appear here: "Published" has a public case study; "Coming Soon" shows its
 * card only (see isPublished / workHref in lib/notion/work.ts).
 */
export type WorkStatus = "Published" | "Coming Soon";

export interface WorkItem {
  id: string;
  slug: string;
  name: string;
  status: WorkStatus;
  order: number;
  eyebrow: string;
  hero: string;
  summary: string;
  role: string;
  org: string;
  timeline: string;
  scope: string;
  tags: string[];
  /** [] on list queries (getAllWork); hydrated only by getWorkBySlug. */
  content: NotionBlock[];
}

export interface WritingPost {
  id: string;
  slug: string;
  name: string;
  category: string;
  hero: string;
  summary: string;
  /** ISO date string, or null if unset. */
  publishedDate: string | null;
  /** [] on list queries (getAllWriting); hydrated only by getWritingBySlug. */
  content: NotionBlock[];
}

export interface HomeSection {
  heading: string;
  paragraphs: string[];
}

export interface HomeChapter {
  /** The part before the "·": "Chapter 01" for "Chapter 01 · Now", "Afterword" for "Afterword · Outside of work". */
  prefix: string;
  /** "01" for "Chapter 01 · Now"; "" for an unnumbered heading like the Afterword. */
  number: string;
  name: string;
  /** Paragraphs that sit directly under the chapter heading, before any section. */
  paragraphs: string[];
  sections: HomeSection[];
}

export interface RichTextSegment {
  text: string;
  bold: boolean;
  italic: boolean;
  href: string | null;
}

/**
 * Discriminated union over the block types actually observed in real Work +
 * Writing content (heading_2, heading_3, paragraph, quote, image, table).
 * Anything else Notion returns is dropped by mapBlocks rather than modeled
 * here speculatively — add a variant only once real content needs it.
 *
 * `table` is intentionally renamed `stat_row`: by convention in this
 * workspace a 2-row table (row 0 = numbers, row 1 = labels) is authored to
 * render as a stat-tile row, not a literal data table, and the type name
 * says so rather than leaving every consumer to rediscover that convention.
 */
export type NotionBlock =
  | { type: "heading_1" | "heading_2" | "heading_3" | "heading_4" | "paragraph" | "quote"; id: string; text: RichTextSegment[] }
  /** A Notion column list: its columns side by side, each with its own blocks. `ratio` is Notion's width share (e.g. 0.5). */
  | { type: "columns"; id: string; columns: { ratio?: number; blocks: NotionBlock[] }[] }
  | {
      type: "image";
      id: string;
      url: string;
      caption: RichTextSegment[];
      source: "file" | "external" | "local";
      /** Local images only (see the case-study page): display size in CSS px; shown no wider than this. */
      width?: number;
      height?: number;
      alt?: string;
      /** Fades out its bottom edge, for an image cropped mid-page. */
      fade?: boolean;
      /** Local only: makes the image a link. */
      href?: string;
      /** Local only: nearly full-bleed (page gutters only), for dense research artifacts whose annotations need the width. */
      wide?: boolean;
      /** Local only: hangs the image in the left margin beside the text on wide screens. */
      inMargin?: boolean;
      /** Local only: the caption sits beside the image on wide screens instead of under it. */
      captionBeside?: boolean;
      /** Local only: `url` is a silent looping video rather than an image, with this still as its poster. */
      video?: { poster?: string };
    }
  | { type: "stat_row"; id: string; numbers: string[]; labels: string[] }
  /** A Notion video block: a YouTube (or other) link, or an uploaded file. YouTube renders as an embedded player. */
  | { type: "video"; id: string; url: string; caption: RichTextSegment[]; source: "file" | "external" }
  /** Local only: a composed figure the page supplies by name (see NotionBlocks' customBlocks). */
  | { type: "custom"; id: string; name: string };

// ---- Raw Notion API shapes (internal — not exported past lib/notion/) ----

export interface RawRichText {
  plain_text: string;
  href: string | null;
  annotations: { bold: boolean; italic: boolean };
}

export interface RawPage {
  id: string;
  properties: Record<string, RawProperty>;
}

export type RawProperty =
  | { type: "title"; title: RawRichText[] }
  | { type: "rich_text"; rich_text: RawRichText[] }
  | { type: "number"; number: number | null }
  | { type: "select"; select: { name: string } | null }
  | { type: "multi_select"; multi_select: { name: string }[] }
  | { type: "date"; date: { start: string } | null };

export interface RawNotionBlock {
  id: string;
  type: string;
  has_children: boolean;
  [key: string]: unknown;
}
