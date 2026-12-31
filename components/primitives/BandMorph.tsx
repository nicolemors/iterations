import { ViewTransition, type ReactNode } from "react";

/**
 * The homepage's green hero settling into the page header (and back).
 *
 * Opt-in per link: only navigations tagged with BAND_MORPH
 * (`<Link transitionTypes={BAND_MORPH_TYPES}>`) pair these elements up, so
 * a direct visit, a reload, or a link from further down the page just
 * changes page as usual. Styling lives in styles/band-morph.css; browsers
 * without View Transitions (and reduced-motion visitors) get a plain
 * page change.
 */
export const BAND_MORPH = "band-morph";
export const BAND_MORPH_TYPES = [BAND_MORPH];

type Part = "band" | "eyebrow" | "wordmark";

export function BandMorph({ part, children }: { part: Part; children: ReactNode }) {
  return (
    <ViewTransition name={`band-morph-${part}`} share={{ [BAND_MORPH]: `band-morph-${part}`, default: "none" }} default="none">
      {children}
    </ViewTransition>
  );
}
