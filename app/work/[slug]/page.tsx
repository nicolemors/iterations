import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWorkBySlug } from "@/lib/notion/work";
import { SiteChrome } from "@/components/site/SiteChrome";
import { NotionBlocks, type ImageBand } from "@/components/notion/NotionBlocks";
import type { NotionBlock } from "@/lib/notion/types";
import { NotionToEvents } from "@/components/work/NotionToEvents";
import { ImageRow } from "@/components/work/ImageRow";
import { LoomEmbed } from "@/components/work/LoomEmbed";
import styles from "./page.module.css";

// No Figma frame for this page yet — honest-minimal: real Notion content,
// plain on-brand layout, no invented copy.

// See the matching comment in app/page.tsx.
export const instant = false;

// Full-bleed color bands behind images, per case study, keyed by image position (0-based).
const IMAGE_BANDS: Record<string, Record<number, ImageBand>> = {
  sequoia: { 1: "pink", 2: "green" },
};

// Phrases linked to their case study wherever a case study's body copy mentions them.
// Opt-in per case study, so the locked pages (My Driveway, Sequoia) stay as they are.
const PHRASE_LINKS: Record<string, Record<string, string>> = {
  "natural-language-search": { Sequoia: "/work/sequoia" },
};

type Placement =
  | {
      /** Placed after this section's heading_2 and the given number of blocks under it. */
      afterHeading: string;
      afterBlocks: number;
    }
  | {
      /** Takes the place of the Notion page's image at this position (0-based, images only). */
      replacesImage: number;
    }
  | {
      /** Placed before the body's first block, as the hero, for a page with no hero image in Notion. */
      atStart: true;
    }
  | {
      /** Placed after the body's last block. */
      atEnd: true;
    };

type LocalImage = Placement & {
  src: string;
  /** Display size in CSS px (the file can be larger, e.g. a 2x or 4x export). */
  width: number;
  height: number;
  alt: string;
  band?: ImageBand;
  /** Fades out the bottom edge, for a screenshot cropped partway down the page. */
  fade?: boolean;
  /** Makes the image a link, e.g. to another case study. */
  href?: string;
  /** Nearly full-bleed (page gutters only), for dense research artifacts whose annotations need the width. */
  wide?: boolean;
  /** Hangs the image in the left margin beside the section's text on wide screens. */
  inMargin?: boolean;
  /** Shown with the image; with captionBeside, beside it on wide screens rather than under it. */
  caption?: string;
  captionBeside?: boolean;
  /** `src` is a silent looping video (an .mp4); `poster` is the still shown before it plays. */
  video?: { poster?: string };
};

/** A composed figure (several images and notes), rendered by the component named here. */
type LocalCustom = Placement & { custom: keyof typeof CUSTOM_BLOCKS };

// Composed figures available to "custom" entries below.
const CUSTOM_BLOCKS = {
  "notion-to-events": <NotionToEvents />,
  "segment-builder-loom": (
    <LoomEmbed
      id="800cf7cb3a7744bdb3bf88227be0ab44"
      heading="Have 5 minutes? Watch me walk through the project."
      title="Video walkthrough of the Segment Builder"
    />
  ),
  "aipdx-about-mission": (
    <ImageRow
      images={[
        {
          src: "/assets/images/about.png",
          width: 504,
          height: 319,
          alt: "AI Portland's About page: “About Us” over a photo of the Onward Rose City sign, with the line “AI Portland exists to help people show up for one of the most important technological and cultural shifts of our lifetime, together.”",
        },
        {
          src: "/assets/images/mission.png",
          width: 504,
          height: 408,
          alt: "AI Portland's mission section: “We believe moments like this deserve to be experienced together,” above a photo of the community listening at an event.",
        },
      ]}
    />
  ),
};

// Images from public/assets/images that aren't in the Notion page (yet),
// placed into the case study's body by section heading, or swapped in for
// one of its Notion images.
const LOCAL_IMAGES: Record<string, (LocalImage | LocalCustom)[]> = {
  "segment-builder": [{ atEnd: true, custom: "segment-builder-loom" }],
  "ai-portland-website": [
    {
      afterHeading: "Designing around how we work",
      afterBlocks: 2,
      custom: "notion-to-events",
    },
    {
      afterHeading: "A brand that grew up",
      afterBlocks: 1,
      src: "/assets/images/aipdx-branding.png",
      width: 760,
      height: 486,
      alt: "The (Super)charged by AI podcast identity: “(Super)” and “by AI” in bold white over a dot-matrix orange “CHARGED”, with the heart-eyed robot, on a dusk photo of downtown Portland.",
    },
    {
      afterHeading: "A brand that grew up",
      afterBlocks: 1,
      src: "/assets/images/aipdx-robots.png",
      width: 560,
      height: 247,
      alt: "The heart-eyed robot mark in pink, orange and white on dark gray.",
    },
    {
      afterHeading: "A brand that grew up",
      afterBlocks: 2,
      custom: "aipdx-about-mission",
    },
    {
      afterHeading: "A brand that grew up",
      afterBlocks: 3,
      src: "/assets/images/aipdx-stories.png",
      width: 680,
      height: 460,
      alt: "AI Portland's Stories page: “Recaps, reflections, and highlights from AI Portland events and the community,” with three story cards: “Use It as Your Second Brain”, “AI Portland goes to Oregon State” and “Why do people keep hanging around after our events end?”",
    },
    {
      afterHeading: "A brand that grew up",
      afterBlocks: 3,
      src: "/assets/images/story.mp4",
      video: { poster: "/assets/images/story-poster.jpg" },
      width: 960,
      height: 631,
      alt: "Screen recording of an AI Portland story, “Why do people keep hanging around after our events end?”, opening from the Stories page.",
    },
  ],
  "natural-language-search": [
    {
      atStart: true,
      src: "/assets/images/search-hero.mp4",
      video: { poster: "/assets/images/search-hero-poster.jpg" },
      width: 960,
      height: 600,
      alt: "Driveway's homepage on desktop and phone with search moved to the top: “Describe the car you're looking for”, with quick queries like Cars under $25k, Low mileage and Family-friendly.",
    },
    {
      afterHeading: "Search was buried",
      afterBlocks: 1,
      src: "/assets/images/search-current-home.png",
      width: 1200,
      height: 753,
      alt: "Annotated audit of the current Driveway homepage: the “Auto Done Easy” marketing hero fills the screen, with a small Search Cars bar below it. Notes: “Current hero is new, aligned with marketing” and “Search is tertiary, and buried.”",
    },
    {
      afterHeading: "Rethinking the AI widget",
      afterBlocks: 2,
      src: "/assets/images/search-widget-critique.png",
      width: 1600,
      height: 895,
      wide: true,
      alt: "Annotated critique of the agency's AI search widget on mobile and desktop: a sparkle-marked “Try using your own words” box inside the marketing hero. Notes say the widget overpowers the homepage and adds a competing entry point, that its orange, sparkle and gradient break Driveway's visual language, and that natural language should enhance search, not redefine it.",
    },
    {
      afterHeading: "Rethinking the AI widget",
      afterBlocks: 2,
      src: "/assets/images/search-SRP.png",
      width: 1100,
      height: 590,
      wide: true,
      alt: "Annotated critique of the agency's Search Results Page on mobile and desktop, with a “Try using your own words” search box above the filters and results. Notes ask how shoppers would know which search parameters were applied, how it would work with saved searches, and point out form radius, icon placement and button-variant issues against the design system.",
      caption:
        "On the Search Results Page, the biggest gap was the missing translation layer between query, filters and results: once results appeared, how would a shopper know what the search had actually applied? I also flagged how it would work with saved searches, and where the design drifted from Sequoia's form patterns.",
    },
    {
      afterHeading: "Exploring the search experience",
      afterBlocks: 6,
      src: "/assets/images/search-user-flow.png",
      width: 860,
      height: 655,
      alt: "User flow: from the homepage or the results page, a shopper either enters a search phrase or taps a search chip (decision points); both map to the existing filters, which return filtered results. A note asks what happens when there isn't a direct mapping.",
    },
    {
      afterHeading: "Exploring the search experience",
      afterBlocks: 6,
      src: "/assets/images/lo-fi.png",
      // Dense, so it's in the wide layout and opens full size to zoom; capped so it doesn't dominate the section.
      width: 1200,
      height: 900,
      wide: true,
      href: "/assets/images/lo-fi.png",
      alt: "Lo-fi quick queries on mobile (opens full size): a chip on the homepage fills the search box, and the results page shows it applied, being edited, extended and cleared. Notes ask how many chips to show and in what order, whether a used chip is replaced with a new suggestion, how to track click-through per query, and how chip width works on mobile.",
    },
    {
      afterHeading: "The final design: Search as a first-class experience",
      afterBlocks: 4,
      src: "/assets/images/search-final.png",
      // Dense enough that it fills the gutters and opens full size to zoom.
      width: 1600,
      height: 737,
      wide: true,
      href: "/assets/images/search-final.png",
      alt: "Final quick-query flow on mobile (opens full size): a “Cars under $25k” quick query on the homepage, the results page with that filter applied, the query extended to “Cars under $25k grey” to add a filter, the input cleared, and a page refresh. Notes: quick queries scroll horizontally to reveal more; search and filters are additive; clearing or deleting removes filters; a page refresh swaps in the next group of quick queries.",
    },
    {
      afterHeading: "Designing beyond the happy path",
      afterBlocks: 4,
      src: "/assets/images/search-non-happy.png",
      width: 1100,
      height: 861,
      alt: "Overview of the “[Hi-fi] Improve Search” design file: sections for mobile and desktop quick queries, mobile manual search, relaxed results, searching outside of shop, competitive research, and a new/used toggle, each with annotated screens.",
    },
    {
      afterHeading: "The outcome",
      afterBlocks: 3,
      src: "/assets/images/search-outcome.mp4",
      video: { poster: "/assets/images/search-outcome-poster.jpg" },
      width: 960,
      height: 708,
      alt: "Screen recording of the final Driveway homepage on desktop: search at the top, “Describe the car you're looking for”, with quick queries like Cars under $25k, Low mileage, Family-friendly, Road trip ready and Winter-ready.",
    },
  ],
  "my-driveway": [
    {
      replacesImage: 0,
      src: "/assets/images/my-dw-hero.png",
      width: 960,
      height: 713,
      alt: "My Driveway's home, “Where you and your car connect”, on desktop and phone: account and vehicle-insight cards, service and value shortcuts, and the customer's vehicles.",
    },
    {
      afterHeading: "Designing a connected experience",
      afterBlocks: 1,
      src: "/assets/images/my-dw-shoes.png",
      width: 1400,
      height: 510,
      alt: "The My Driveway information architecture: navigation and profile, My Showroom, My Vehicles and My Financing, with the links between them and out to flows like pre-qualification, selling and service.",
    },
    {
      afterHeading: "Designing a connected experience",
      afterBlocks: 1,
      src: "/assets/images/my-dw-mapping.png",
      width: 560,
      height: 623,
      alt: "A map of the Manage Vehicle page: each feature leads somewhere, to the Service Hub, Vehicle Specs and My Financing, or out to selling, F&I, Driveway Finance, insurance and pre-qualification.",
      caption:
        "One of our guiding principles was “no dead ends.” Every interaction needed to provide an intuitive path to related information or functionality. We wanted customers to move seamlessly between managing their vehicles, tracking purchases, accessing documents, and connecting with dealership and service teams.",
      captionBeside: true,
    },
    {
      afterHeading: "Designing a connected experience",
      afterBlocks: 2,
      src: "/assets/images/ecosystem.mp4",
      video: { poster: "/assets/images/ecosystem-poster.jpg" },
      width: 1170,
      height: 695,
      alt: "The Driveway ecosystem: cart, vehicle management, order tracking and service scheduling screens, connected by hand-drawn arrows.",
      band: "pink",
    },
    {
      afterHeading: "Scaling the team without fragmenting the product",
      afterBlocks: 3,
      src: "/assets/images/my-dw-team.png",
      width: 860,
      height: 384,
      alt: "Team structure: Nicole Mors (direction, alignment, delivery) over two onshore US design leads, who between them lead twelve offshore designers in Brazil and Colombia.",
    },
    {
      afterHeading: "Sequoia gave the team a shared starting point",
      afterBlocks: 0,
      // sequoia-graphic.png with its empty right-hand margin trimmed off.
      src: "/assets/images/sequoia-card.png",
      width: 300,
      height: 233,
      alt: "Sequoia design system: components, patterns, documentation and engineering guidelines. See the Sequoia case study.",
      href: "/work/sequoia",
      inMargin: true,
    },
    {
      afterHeading: "What shipped",
      afterBlocks: 1,
      // Composed from my-dw-full-manage-.png (cropped to a browser window) and my-dw-orders.png.
      src: "/assets/images/my-dw-shipped.png",
      width: 1100,
      height: 813,
      alt: "What shipped: the My Driveway vehicle page for a 2024 Toyota RAV4 in a browser window, with the Orders screen on a phone in front of it, tracking an order through to delivery.",
      band: "pink",
    },
  ],
};

const headingText = (block: NotionBlock) => (block.type === "heading_2" ? block.text.map((t) => t.text).join("").trim() : null);

/** Splices a case study's local images into its Notion blocks, and adds their bands to the image-band map. */
function withLocalImages(slug: string, blocks: NotionBlock[]) {
  const content = [...blocks];
  const bands = { ...IMAGE_BANDS[slug] };
  for (const [i, image] of (LOCAL_IMAGES[slug] ?? []).entries()) {
    const label = "custom" in image ? image.custom : image.src;
    const band = "custom" in image ? undefined : image.band;
    const block: NotionBlock =
      "custom" in image
        ? { type: "custom", id: `local-${slug}-${i}`, name: image.custom }
        : {
      type: "image",
      id: `local-${slug}-${i}`,
      url: image.src,
      caption: image.caption ? [{ text: image.caption, bold: false, italic: false, href: null }] : [],
      captionBeside: image.captionBeside,
      href: image.href,
      inMargin: image.inMargin,
      wide: image.wide,
      source: "local",
      width: image.width,
      height: image.height,
      alt: image.alt,
      fade: image.fade,
      video: image.video,
    };
    if ("atEnd" in image) {
      content.push(block);
      continue;
    }
    if ("atStart" in image) {
      content.unshift(block);
      // Every image after it moves along one position.
      for (const key of Object.keys(bands).map(Number).sort((a, b) => b - a)) {
        bands[key + 1] = bands[key]!;
        delete bands[key];
      }
      if (band) bands[0] = band;
      continue;
    }
    if ("replacesImage" in image) {
      const target = content.filter((b) => b.type === "image")[image.replacesImage];
      const at = target ? content.indexOf(target) : -1;
      if (at === -1) {
        if (process.env.NODE_ENV !== "production") console.warn(`[work] ${slug} has no image ${image.replacesImage} to replace — leaving out ${label}.`);
        continue;
      }
      content[at] = block;
      if (band) bands[image.replacesImage] = band;
      continue;
    }
    const at = content.findIndex((b) => headingText(b) === image.afterHeading);
    if (at === -1) {
      if (process.env.NODE_ENV !== "production") console.warn(`[work] No "${image.afterHeading}" heading in ${slug} — leaving out ${label}.`);
      continue;
    }
    // Step past afterBlocks of the Notion page's own blocks, skipping any local images already placed there.
    let insertAt = at + 1;
    for (let n = 0; n < image.afterBlocks && insertAt < content.length; insertAt++) {
      if (!content[insertAt]?.id.startsWith("local-")) n++;
    }
    while (insertAt < content.length && content[insertAt]?.id.startsWith("local-")) insertAt++;
    content.splice(insertAt, 0, block);
    if (band) bands[content.slice(0, insertAt).filter((b) => b.type === "image").length] = band;
  }
  return { content, bands };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await getWorkBySlug(slug);
  return { title: item?.name ?? "Work" };
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getWorkBySlug(slug);
  if (!item) notFound();

  const meta = [
    { label: "Role", value: item.role },
    { label: "Org", value: item.org },
    { label: "Timeline", value: item.timeline },
    { label: "Scope", value: item.scope },
  ].filter((m) => m.value);
  const { content, bands } = withLocalImages(slug, item.content);

  return (
    <SiteChrome>
      <article className={styles.article}>
        <header className={styles.header}>
          {item.eyebrow && <p className={styles.eyebrow}>{item.eyebrow}</p>}
          <h1 className={styles.heading}>{item.name}</h1>
          {item.summary && <p className={styles.summary}>{item.summary}</p>}
          {meta.length > 0 && (
            <dl className={styles.meta}>
              {meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>
        <NotionBlocks blocks={content} featureImages imageBands={bands} phraseLinks={PHRASE_LINKS[slug]} customBlocks={CUSTOM_BLOCKS} />
      </article>
    </SiteChrome>
  );
}
