import Image from "next/image";
import { MorphLink } from "@/components/site/MorphLink";
import type { CSSProperties } from "react";
import type { WorkItem } from "@/lib/notion/types";
import { BrowserMockup } from "@/components/primitives/BrowserMockup";
import { LoopingVideo } from "@/components/notion/LoopingVideo";
import { ComingSoonLabel } from "@/components/primitives/ComingSoonLabel";
import { workHref } from "@/lib/notion/work";
import typeStyles from "@/styles/type.module.css";
import styles from "./WorkEntry.module.css";

export interface WorkEntryImage {
  src: string;
  /** Known for local screenshots; Notion images arrive without dimensions. */
  width?: number;
  height?: number;
  /**
   * `src` is a silent looping video that carries its own background, so it
   * fills the frame edge to edge (no gradient inset); `poster` shows until it plays.
   */
  video?: { poster?: string };
  /** A finished card that brings its own background and corners: fills the frame edge to edge, like a video. */
  fill?: boolean;
}

interface WorkEntryProps {
  item: Pick<WorkItem, "slug" | "name" | "status" | "eyebrow" | "hero" | "summary">;
  image?: WorkEntryImage;
  /** "beside": image left, copy right. "stacked": image above copy. */
  layout: "beside" | "stacked";
  /** Frame width in px for "beside"; "stacked" frames fill their column. */
  imageWidth?: number;
  /** Frame aspect ratio, e.g. "241 / 238". */
  aspect: string;
  tone?: "pink" | "green";
  /**
   * "toned": the screenshot inset on a brand gradient. "browser": in the
   * fake browser window from the homepage's teasers (BrowserMockup), for
   * the small thumbnails; `aspect` and `tone` don't apply.
   */
  frame?: "toned" | "browser";
  /** The browser window's address bar, with frame="browser". */
  url?: string;
  on?: "light" | "dark";
  className?: string;
}

/**
 * One project on the Work page: project type (Eyebrow), title (Name), intro
 * (Hero) and lede (Summary), all straight from the project's Notion page.
 * Size, orientation and placement are set per call — the page art-directs
 * each one rather than repeating a card. The title link stretches over the
 * whole entry, so it's one tab stop and the image is clickable too.
 * A Coming Soon item keeps its card but isn't a link: its title is plain
 * text, it doesn't lift on hover, and it carries a "Coming soon" label.
 */
export function WorkEntry({
  item,
  image,
  layout,
  imageWidth = 241,
  aspect,
  tone = "pink",
  frame = "toned",
  url = "driveway.com",
  on = "light",
  className = "",
}: WorkEntryProps) {
  const href = workHref(item);
  const vars = {
    "--entry-image-width": `${imageWidth}px`,
    "--entry-image-aspect": aspect,
  } as CSSProperties;
  return (
    <article
      className={`${styles.entry} ${styles[layout]} ${on === "dark" ? styles.onDark : ""} ${href ? "" : styles.comingSoon} ${className}`}
      style={vars}
    >
      {frame === "browser" ? (
        <div className={styles.browserFrame}>
          <BrowserMockup
            url={url}
            screenshotSrc={image?.src}
            screenshotAlt={`${item.name} — preview`}
            // Notion images arrive without dimensions; the window crops to 3:2 from the top either way.
            screenshotWidth={image?.width ?? 1440}
            screenshotHeight={image?.height ?? 960}
          />
        </div>
      ) : (
        <div className={`${styles.frame} ${image?.video || image?.fill ? styles.frameVideo : styles[tone]}`}>
          {image &&
            (image.video && image.width && image.height ? (
              <LoopingVideo
                className={styles.video}
                src={image.src}
                poster={image.video.poster}
                width={image.width}
                height={image.height}
                label={`${item.name} — preview`}
              />
            ) : image.width && image.height ? (
              <Image
                src={image.src}
                alt={`${item.name} — preview`}
                width={image.width}
                height={image.height}
                sizes={
                  layout === "stacked"
                    ? "(max-width: 1024px) 100vw, 600px"
                    : "320px"
                }
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- Notion image dimensions aren't known ahead of render
              <img
                src={image.src}
                alt={`${item.name} — preview`}
                loading="lazy"
              />
            ))}
        </div>
      )}
      <div className={styles.copy}>
        {item.eyebrow && <p className={styles.eyebrow}>{item.eyebrow}</p>}
        <h3 className={`${typeStyles.headingProject} ${styles.title}`}>
          {href ? (
            <MorphLink className={styles.link} href={href}>
              {item.name}
            </MorphLink>
          ) : (
            // The sticker hangs off the end of the name (inside the title, so pages that
            // line entries up by their copy's children still can).
            <span className={styles.soonAnchor}>
              {item.name}
              <ComingSoonLabel on={on} className={styles.soon} />
            </span>
          )}
        </h3>
        {/* Intro and lede share a wrapper so a page can line entries up by eyebrow / title / body. */}
        <div>
          {item.hero && (
            <p className={`${typeStyles.textLarge} ${styles.intro}`}>
              {item.hero}
            </p>
          )}
          {item.summary && (
            <p className={`${typeStyles.textBody} ${styles.lede}`}>
              {item.summary}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
