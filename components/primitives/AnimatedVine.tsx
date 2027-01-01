import { readFileSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";

/**
 * The hand-drawn vine, growing in on page load.
 *
 * Rendered as inline SVG rather than an <img>: an SVG animated inside an
 * <img> only starts its clock when the browser first paints it, which made
 * the vine flash fully drawn, vanish, then grow — and an <img> waiting for
 * its src shows an empty-image outline. Inline, its CSS animations run in
 * the page from the moment it's parsed, and a delay simply holds the first
 * (invisible) frame.
 *
 * The source file stays the single source of truth: its <style> block is
 * scoped to `.vine-root` (ids become classes so two vines on a page don't
 * clash) and emitted once per page via React's deduplicated <style>.
 */

const SOURCE = readFileSync(path.join(process.cwd(), "public/assets/svg/vine.svg"), "utf8");

function scopeSvg(source: string): { css: string; markup: string } {
  const style = source.match(/<style>([\s\S]*?)<\/style>/);
  let css = style?.[1] ?? "";
  let markup = style ? source.replace(style[0], "") : source;

  for (const [, id] of markup.matchAll(/id="([^"]+)"/g)) {
    if (!id) continue;
    const cls = `vine-${id}`;
    markup = markup.replace(`id="${id}"`, `class="${cls}"`);
    css = css.replace(new RegExp(`#${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`, "g"), `.${cls}`);
  }

  // The file's bare `svg` selectors were written for its own document; inline they'd hit every SVG on the page.
  css = css.replace(/(^|\n)svg path \{/g, "$1.vine-root svg path {").replace(/(^|\n)svg \{/g, "$1.vine-root svg {");

  css += `
.vine-root { display: block; }
.vine-root svg { display: block; width: 100%; height: auto; }
/* Per-vine start delay; "both" holds the first (invisible) frame until it starts. */
.vine-root path { animation-delay: var(--vine-delay, 0s) !important; animation-fill-mode: both !important; }
`;
  return { css, markup };
}

const { css: VINE_CSS, markup: VINE_MARKUP } = scopeSvg(SOURCE);

interface AnimatedVineProps {
  className?: string;
  /** Holds the vine back this long before it starts growing — for staggering two vines. */
  delayMs?: number;
}

export function AnimatedVine({ className = "", delayMs = 0 }: AnimatedVineProps) {
  return (
    <>
      <style href="animated-vine" precedence="default">
        {VINE_CSS}
      </style>
      <span
        className={`vine-root ${className}`}
        style={{ "--vine-delay": `${delayMs}ms` } as CSSProperties}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: VINE_MARKUP }}
      />
    </>
  );
}
