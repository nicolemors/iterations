import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { NotionBlock } from "@/lib/notion/types";
import { renderRichText, type PhraseLinks } from "./renderRichText";
import { LoopingVideo } from "./LoopingVideo";
import { getYoutubeVideoId, youtubeEmbedUrl } from "@/lib/youtube";
import { slugify } from "@/lib/slugify";
import styles from "./blocks.module.css";

interface NotionBlocksProps {
  blocks: NotionBlock[];
  /** Breaks images out of the reading column to 80% of the viewport. */
  featureImages?: boolean;
  /** Full-bleed color band behind an image, keyed by image position (0-based, counting images only). */
  imageBands?: Record<number, ImageBand>;
  /** Phrases linked wherever they appear in paragraphs, quotes and captions (not headings). */
  phraseLinks?: PhraseLinks;
  /** Composed figures for "custom" blocks, by name. */
  customBlocks?: Record<string, ReactNode>;
  /**
   * Show Notion Heading 1 blocks, set as section headings (the page title is
   * the page's own h1). Off for case studies, whose Heading 1s repeat their title.
   */
  showHeading1?: boolean;
}

export type ImageBand = "pink" | "green";

/**
 * Renders a Work case study's or Writing post's body. Shared by both detail
 * pages because block-level rendering (what a paragraph, image, or quote
 * looks like) is the same concern regardless of content type — this is
 * exactly the "genuinely identical" case the component-structure plan says
 * to share, not the art-directed-per-section case it says not to generify.
 * Honest-minimal: no bespoke per-chapter art direction, no Figma frame for
 * either detail page yet.
 */
export function NotionBlocks({ blocks, featureImages = false, imageBands = {}, phraseLinks = {}, customBlocks = {}, showHeading1 = false }: NotionBlocksProps) {
  const imageIds = blocks.filter((b) => b.type === "image").map((b) => b.id);

  function figureClass(block: Extract<NotionBlock, { type: "image" }>) {
    if (block.inMargin) return `${styles.figure} ${styles.inMargin}`;
    if (block.wide) return `${styles.figure} ${styles.wide}`;
    const beside = block.captionBeside ? ` ${styles.captionBeside}` : "";
    const band = imageBands[imageIds.indexOf(block.id)];
    if (band) return `${styles.figure} ${styles.band} ${styles[band]}${beside}`;
    if (featureImages) return `${styles.figure} ${styles.featured}${beside}`;
    return `${styles.figure}${beside}`;
  }

  return (
    <div className={styles.body}>
      {blocks.map((block) => {
        switch (block.type) {
          case "heading_2": {
            const text = block.text.map((t) => t.text).join("");
            return (
              <h2 key={block.id} id={slugify(text)} className={styles.heading2}>
                {renderRichText(block.text)}
              </h2>
            );
          }
          case "heading_1": {
            if (!showHeading1) return null;
            const text = block.text.map((t) => t.text).join("");
            return (
              <h2 key={block.id} id={slugify(text)} className={styles.heading2}>
                {renderRichText(block.text)}
              </h2>
            );
          }
          case "heading_3":
            return (
              <h3 key={block.id} className={styles.heading3}>
                {renderRichText(block.text)}
              </h3>
            );
          // Set like Heading 3: the articles have no smaller heading style.
          case "heading_4":
            return (
              <h4 key={block.id} className={styles.heading3}>
                {renderRichText(block.text)}
              </h4>
            );
          case "columns":
            return (
              <div
                key={block.id}
                className={styles.columns}
                style={{ "--columns": block.columns.map((c) => `minmax(0, ${c.ratio ?? 1}fr)`).join(" ") } as CSSProperties}
              >
                {block.columns.map((column, i) => (
                  <div key={i} className={styles.column}>
                    <NotionBlocks blocks={column.blocks} phraseLinks={phraseLinks} customBlocks={customBlocks} showHeading1={showHeading1} />
                  </div>
                ))}
              </div>
            );
          case "paragraph":
            return (
              <p key={block.id} className={styles.paragraph}>
                {renderRichText(block.text, phraseLinks)}
              </p>
            );
          case "quote":
            return (
              <blockquote key={block.id} className={styles.quote}>
                {renderRichText(block.text, phraseLinks)}
              </blockquote>
            );
          case "image": {
            // A link to a file (e.g. an image's full-size original) opens it in a new tab; a link to a page navigates.
            const toFile = block.href && /\.(png|jpe?g|webp|avif|gif|svg|pdf)$/i.test(block.href);
            const linked = (media: ReactNode) =>
              !block.href ? (
                media
              ) : toFile ? (
                <a className={`${styles.imageLink} ${styles.zoomLink}`} href={block.href} target="_blank" rel="noopener noreferrer">
                  {media}
                </a>
              ) : (
                <Link className={styles.imageLink} href={block.href}>
                  {media}
                </Link>
              );
            return (
              <figure
                key={block.id}
                className={figureClass(block)}
                // A wide figure's column is the image's own width, so its caption lines up with the image.
                style={block.wide && block.width ? ({ "--figure-max": `${block.width}px` } as CSSProperties) : undefined}
              >
                {linked(block.video && block.width && block.height ? (
                  <LoopingVideo
                    src={block.url}
                    poster={block.video.poster}
                    width={block.width}
                    height={block.height}
                    label={block.alt ?? ""}
                    className={`${styles.image} ${styles.natural}`}
                  />
                ) : block.source === "local" && block.width && block.height ? (
                  // A local image with a known display size: optimised by next/image (1x/2x
                  // srcset), so a large export isn't sent whole.
                  <Image
                    src={block.url}
                    alt={block.alt ?? ""}
                    className={`${styles.image} ${styles.natural} ${block.fade ? styles.fade : ""}`}
                    width={block.width}
                    height={block.height}
                    style={{ maxWidth: block.width }}
                    priority={imageIds.indexOf(block.id) === 0}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- Notion image dimensions aren't known ahead of render
                  <img src={block.url} alt={block.caption.map((t) => t.text).join("") || ""} className={styles.image} />
                ))}
                {block.caption.length > 0 && <figcaption className={styles.caption}>{renderRichText(block.caption, phraseLinks)}</figcaption>}
              </figure>
            );
          }
          case "stat_row":
            return (
              <div key={block.id} className={styles.statRow}>
                {block.numbers.map((n, i) => (
                  <div key={i} className={styles.stat}>
                    <span className={n.length > 4 ? `${styles.statNumber} ${styles.statWords}` : styles.statNumber}>{n}</span>
                    <span className={styles.statLabel}>{block.labels[i] ?? ""}</span>
                  </div>
                ))}
              </div>
            );
          case "video": {
            const youtubeId = block.source === "external" ? getYoutubeVideoId(block.url) : null;
            const captionText = block.caption.map((t) => t.text).join("");
            return (
              <figure key={block.id} className={featureImages ? `${styles.figure} ${styles.featured}` : styles.figure}>
                {youtubeId ? (
                  <div className={styles.videoFrame}>
                    <iframe
                      src={youtubeEmbedUrl(youtubeId)}
                      title={captionText || "YouTube video"}
                      loading="lazy"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <video className={styles.image} src={block.url} controls preload="metadata" aria-label={captionText || undefined} />
                )}
                {block.caption.length > 0 && <figcaption className={styles.caption}>{renderRichText(block.caption, phraseLinks)}</figcaption>}
              </figure>
            );
          }
          case "custom":
            return <Fragment key={block.id}>{customBlocks[block.name] ?? null}</Fragment>;
          default:
            return null;
        }
      })}
    </div>
  );
}
