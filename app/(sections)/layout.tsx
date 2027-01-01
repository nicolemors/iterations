import type { ReactNode } from "react";
import { SiteFrame } from "@/components/site/SiteChrome";

// Work, About and Writing share this layout, so their header (wordmark,
// vines, nav) stays put when moving between them: a layout isn't re-rendered
// on navigation within it. Coming from or going to the homepage mounts or
// unmounts it, which is what plays the green band morph (see BandMorph).
// Case studies and posts sit outside the group and keep their own header.

export default function SectionsLayout({ children }: { children: ReactNode }) {
  return <SiteFrame header="centered">{children}</SiteFrame>;
}
