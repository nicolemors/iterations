"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BAND_MORPH_TYPES } from "@/components/primitives/BandMorph";
import { NAV_LINKS } from "@/lib/site";
import styles from "./SiteNav.module.css";

/** A case study or post: its bar header morphs back into the Work/Writing header (see BandMorph). */
const isDetailPage = (pathname: string) => /^\/(work|writing)\/[^/]+/.test(pathname);

/** True on the link's own page and anything under it (/work/sequoia counts as Work). */
function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The site's primary nav — the homepage hero and every page header use this
 * one. Links are plain pink; only the current section is underlined (and
 * marked aria-current for assistive tech).
 */
export function SiteNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav className={className} aria-label="Primary">
      <ul className={styles.list}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ) : link.href.startsWith("#") ? (
              // An in-page jump (About → the footer): a plain anchor, scrolled smoothly by globals.css.
              <a className={styles.link} href={link.href}>
                {link.label}
              </a>
            ) : (
              <Link
                className={styles.link}
                href={link.href}
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                // From the homepage hero, the green band morphs into the page header, and
                // from a case study or post the bar header morphs back into the big one (see
                // BandMorph). Between Work, About and Writing the header stays put.
                transitionTypes={pathname === "/" || isDetailPage(pathname) ? BAND_MORPH_TYPES : undefined}
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
