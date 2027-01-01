import { Suspense, type ReactNode } from "react";
import { SiteHeader, type SiteHeaderVariant } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import styles from "./SiteChrome.module.css";

/**
 * Shared chrome for every page but the homepage (whose hero has its own nav):
 * green header band, page content, pink Afterword footer.
 *
 * It comes in two halves so the header can live in a layout:
 * - SiteFrame: the page column and header. Work, About and Writing share
 *   it through app/(sections)/layout.tsx, so moving between them keeps the
 *   same header (no re-render, no replayed vines); only arriving from or
 *   leaving for the homepage animates it.
 * - SiteContent: a page's content plus the footer, inside a SiteFrame.
 * SiteChrome is both at once, for pages that bring their own header.
 */

interface SiteFrameProps {
  children: ReactNode;
  /** Passed to SiteHeader: "centered" puts the wordmark, vines and nav in a centred stack. */
  header?: SiteHeaderVariant;
}

export function SiteFrame({ children, header = "bar" }: SiteFrameProps) {
  return (
    <div className={styles.page}>
      <SiteHeader variant={header} />
      {children}
    </div>
  );
}

interface SiteContentProps {
  children: ReactNode;
  /** Gary's head beside the footer's contact links. Writing turns it off: Gary sits on the footer's edge there instead. */
  footerGary?: boolean;
  /**
   * Drawings standing on the footer's top edge. The layer is a zero-height
   * strip whose top is that edge, so children position against it.
   */
  footerEdge?: ReactNode;
}

/**
 * The footer reads Notion, so it streams in behind Suspense and pages without
 * other data (like About) keep a static shell. Every page but the homepage
 * has Gary's head beside the footer's contact links, unless it opts out.
 */
export function SiteContent({ children, footerGary = true, footerEdge }: SiteContentProps) {
  return (
    <>
      {children}
      <div className={styles.footer}>
        <Suspense fallback={null}>
          <SiteFooter gary={footerGary} />
        </Suspense>
        {footerEdge && (
          <div className={styles.footerEdge} aria-hidden="true">
            {footerEdge}
          </div>
        )}
      </div>
    </>
  );
}

export function SiteChrome({ children, header }: SiteFrameProps & SiteContentProps) {
  return (
    <SiteFrame header={header}>
      <SiteContent>{children}</SiteContent>
    </SiteFrame>
  );
}
