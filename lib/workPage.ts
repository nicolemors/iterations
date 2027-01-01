// Page-level editorial copy for /work (Figma 501:18047) — the intro and the
// chapter framing. Project titles, types, intros and summaries are NOT here:
// they come from each project's page in the Notion Work database, matched by
// slug. Which projects sit in which chapter slot is art direction, so it
// lives in app/work/page.tsx alongside the layout.

export interface WorkChapter {
  number: string;
  name: string;
  dek: string;
}

export const WORK_INTRO = "A selection of systems, product and community work from the last several years.";

export const WORK_CHAPTERS = {
  systems: {
    number: "01",
    name: "Systems",
    dek: "Building the shared infrastructure that helps teams move faster without losing quality.",
  },
  products: {
    number: "02",
    name: "Products",
    dek: "Using design to make ambiguous problems concrete enough to test, build, and fund.",
  },
  community: {
    number: "03",
    name: "Community",
    dek: "Building the spaces I want to exist",
  },
  earlier: {
    number: "04",
    name: "Earlier",
    dek: "Before leadership became the job.",
  },
} satisfies Record<string, WorkChapter>;
