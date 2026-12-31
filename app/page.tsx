import { getHomepageContent } from "@/lib/notion/homepage";
import { getAllWork, isPublished, workHref } from "@/lib/notion/work";
import type { HomeChapter, HomeSection, WorkItem } from "@/lib/notion/types";
import { ChapterIntro } from "@/components/home/ChapterIntro";
import { ChapterNow, type ProjectTeaser } from "@/components/home/ChapterNow";
import { ChapterAlsoNow } from "@/components/home/ChapterAlsoNow";
import { ChapterBeforeEarlierWriting, type WorkLine } from "@/components/home/ChapterBeforeEarlierWriting";
import { MAKING_NOTE, SEQUOIA_NOTE } from "@/components/home/doodles/notes";
import { SiteFooter } from "@/components/site/SiteFooter";
import { RESUME_HREF } from "@/lib/site";
import { WORK_SCREENSHOTS } from "@/lib/workImages";

// The whole page depends on live Notion data top to bottom — there's no
// useful static shell to ship ahead of it, so this opts out of Cache
// Components' instant-navigation prerendering rather than fight it with
// Suspense boundaries that would just wrap the entire body anyway. This is
// the Next 16 equivalent of the old `dynamic = "force-dynamic"`.
export const instant = false;

// Headings on the Homepage page that differ from their Work item's Name.
const WORK_NAME_ALIASES: Record<string, string> = {
  "Sequoia Design System": "Sequoia",
};

const EMPTY_SECTION: HomeSection = { heading: "", paragraphs: [] };

function findWork(all: WorkItem[], heading: string): WorkItem | undefined {
  const name = WORK_NAME_ALIASES[heading] ?? heading;
  return all.find((w) => w.name === name);
}

function findChapter(chapters: HomeChapter[], name: string): HomeChapter {
  const match = chapters.find((c) => c.name === name);
  if (!match && process.env.NODE_ENV !== "production") {
    console.warn(`[home] No "${name}" chapter found on the Homepage page — rendering it empty.`);
  }
  return match ?? { prefix: "", number: "", name, paragraphs: [], sections: [] };
}

/** Splits out "Segment Builder — Complex audience logic…" lines, which link to the Work item they name. */
function splitWorkLines(paragraphs: string[], all: WorkItem[]): { body: string[]; workLines: WorkLine[] } {
  const body: string[] = [];
  const workLines: WorkLine[] = [];
  for (const paragraph of paragraphs) {
    const [name = "", description = ""] = paragraph.split(" — ", 2);
    const work = description ? findWork(all, name) : undefined;
    if (work) {
      workLines.push({ name, description, href: workHref(work) });
    } else {
      body.push(paragraph);
    }
  }
  return { body, workLines };
}

export default async function HomePage() {
  const [chapters, allWork] = await Promise.all([getHomepageContent(), getAllWork()]);

  const intro = findChapter(chapters, "Intro");
  const now = findChapter(chapters, "Now");
  const alsoNow = findChapter(chapters, "Also Now");
  const before = findChapter(chapters, "Before That");
  const earlier = findChapter(chapters, "Earlier");
  const writing = findChapter(chapters, "Writing");

  const [lithia = EMPTY_SECTION, ...nowSections] = now.sections;
  const [dek = "", ...lithiaBody] = lithia.paragraphs;

  const projects: ProjectTeaser[] = nowSections.flatMap((section) => {
    const work = findWork(allWork, section.heading);
    if (!work) return [];
    // Teasers show a still in their own browser window; a video or a finished card (Work page only) doesn't apply.
    const local = WORK_SCREENSHOTS[work.slug];
    const screenshot = local?.video || local?.fill ? undefined : local;
    return [
      {
        heading: section.heading,
        // A Coming Soon project shows the same card copy as on the Work page (its
        // Hero and Summary), not the Homepage page's write-up of the case study.
        paragraphs: isPublished(work) ? section.paragraphs : [work.hero, work.summary].filter(Boolean),
        href: workHref(work),
        screenshotSrc: screenshot?.src,
        screenshotAlt: `${section.heading} — preview`,
        screenshotWidth: screenshot?.width ?? 1500,
        screenshotHeight: screenshot?.height ?? 1000,
        marginNote: work.slug === "sequoia" ? SEQUOIA_NOTE : undefined,
      },
    ];
  });

  const [aiPortland = EMPTY_SECTION] = alsoNow.sections;
  const [airship = EMPTY_SECTION] = before.sections;
  const [makingThings = EMPTY_SECTION] = earlier.sections;
  const [writingSection = EMPTY_SECTION] = writing.sections;
  const airshipSplit = splitWorkLines(airship.paragraphs, allWork);

  return (
    <>
      <ChapterIntro number={intro.number} name={intro.name} paragraphs={intro.paragraphs} />

      <ChapterNow
        number={now.number}
        name={now.name}
        heading={lithia.heading}
        dek={dek}
        body={lithiaBody}
        phoneSrc="/assets/images/static-phone.png"
        projects={projects}
      />

      <ChapterAlsoNow
        number={alsoNow.number}
        name={alsoNow.name}
        heading={aiPortland.heading}
        paragraphs={aiPortland.paragraphs}
        href={(() => {
          const aiPortlandWork = findWork(allWork, "Building AI Portland");
          return aiPortlandWork ? workHref(aiPortlandWork) : "/work/ai-portland";
        })()}
        photoSrc="/assets/images/ai-portland-crowd.jpg"
        photoAlt="A full ballroom at an AI Portland event"
      />

      <ChapterBeforeEarlierWriting
        columns={[
          {
            number: before.number,
            name: before.name,
            heading: airship.heading,
            paragraphs: airshipSplit.body,
            workLines: airshipSplit.workLines,
            link: { href: "/work/segment-builder", label: "See some of my Airship work" },
            marginNote: MAKING_NOTE,
          },
          {
            number: earlier.number,
            name: earlier.name,
            heading: makingThings.heading,
            paragraphs: makingThings.paragraphs,
            link: { href: RESUME_HREF, label: "See my resume" },
          },
          {
            number: writing.number,
            name: writing.name,
            heading: writingSection.heading,
            paragraphs: writingSection.paragraphs,
            link: { href: "/writing", label: "Read articles" },
          },
        ]}
      />

      <SiteFooter />
    </>
  );
}
