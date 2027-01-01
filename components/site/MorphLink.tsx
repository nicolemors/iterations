"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { BAND_MORPH_TYPES } from "@/components/primitives/BandMorph";

interface MorphLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** True while any of the page header's green band is on screen. */
function headerOnScreen() {
  const header = document.querySelector("[data-site-header]");
  return !!header && header.getBoundingClientRect().bottom > 0;
}

/**
 * A link from the Work or Writing list into a case study or post. While the
 * page header is on screen, the navigation is tagged BAND_MORPH so the big
 * centred header settles into the case study's bar (see BandMorph). Once
 * it's scrolled away, it's a plain page change: a morph from off screen
 * would fly the band in from above. Modified clicks (new tab, etc.) are
 * left to the browser.
 */
export function MorphLink({ href, className, children }: MorphLinkProps) {
  const router = useRouter();

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!headerOnScreen()) return;
    event.preventDefault();
    router.push(href, { transitionTypes: BAND_MORPH_TYPES });
  }

  return (
    <Link className={className} href={href} onClick={onClick}>
      {children}
    </Link>
  );
}
