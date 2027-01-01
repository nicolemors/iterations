import Link from "next/link";
import type { ReactNode } from "react";
import type { RichTextSegment } from "@/lib/notion/types";

/** Phrases to link wherever they appear in body copy, e.g. { Sequoia: "/work/sequoia" }. */
export type PhraseLinks = Record<string, string>;

/** Splits plain text around any phrase in `links` (whole words only), linking each match to its page. */
function linkPhrases(text: string, links: PhraseLinks, key: string): ReactNode {
  const phrases = Object.keys(links);
  if (phrases.length === 0) return text;
  const pattern = new RegExp(`\\b(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`);
  const parts = text.split(pattern);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    links[part] ? (
      <Link key={`${key}-${i}`} href={links[part]}>
        {part}
      </Link>
    ) : (
      part
    ),
  );
}

/**
 * Flattens a Notion rich-text segment array into inline JSX. A pure
 * structural mapping (bold/italic/link → strong/em/a), not a design
 * decision, so this is a function, not a component. `phraseLinks` turns
 * named phrases in segments that aren't already links into links.
 */
export function renderRichText(segments: RichTextSegment[], phraseLinks: PhraseLinks = {}): ReactNode {
  return segments.map((segment, i) => {
    let node: ReactNode = segment.href ? segment.text : linkPhrases(segment.text, phraseLinks, `p-${i}`);
    if (segment.bold) node = <strong key={`b-${i}`}>{node}</strong>;
    if (segment.italic) node = <em key={`i-${i}`}>{node}</em>;
    if (segment.href) {
      node = (
        <a key={`a-${i}`} href={segment.href} target="_blank" rel="noopener noreferrer">
          {node}
        </a>
      );
    }
    return <span key={i}>{node}</span>;
  });
}
