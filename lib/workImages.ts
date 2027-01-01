// Screenshots (or a looping video) for Work items, keyed by slug. The Work
// database has no image property yet, so they live here. Items without an
// entry render an empty frame. A video or a finished card (`fill`) here wins
// over the Notion thumbnail.
export const WORK_SCREENSHOTS: Record<string, { src: string; width: number; height: number; video?: { poster?: string }; fill?: boolean }> = {
  "natural-language-search": { src: "/assets/images/_placeholder-natural-language-search.png", width: 1440, height: 1204 },
  sequoia: { src: "/assets/images/sequoia-design-system.png", width: 3016, height: 1638 },
  // Card art only: Decline to Deal is Coming Soon, so its case study and Notion imagery stay private.
  "decline-to-deal": { src: "/assets/images/mariner-coming-soon.png", width: 7604, height: 5128 },
  // A finished card (its own green gradient and corners), so it fills the frame and beats the Notion thumbnail.
  "segment-builder": { src: "/assets/images/segment-builder-thumb.png", width: 1496, height: 932, fill: true },
  // A 960px copy of AI-Portland.mp4 (half the file size); the Work page shows it about 590px wide.
  "ai-portland-website": {
    src: "/assets/images/ai-portland-work.mp4",
    width: 960,
    height: 704,
    video: { poster: "/assets/images/ai-portland-work-poster.jpg" },
  },
};
