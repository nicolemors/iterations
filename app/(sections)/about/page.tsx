import Image from "next/image";
import type { Metadata } from "next";
import { SiteContent } from "@/components/site/SiteChrome";
import { PageIntro } from "@/components/site/PageIntro";
import { ABOUT_INTRO } from "@/lib/pageIntros";
import styles from "./page.module.css";

// No Figma frame for this page yet — honest-minimal presentation (plain,
// on-brand typography/color, no bespoke art direction) with the real bio
// copy already written for the current site, not invented. No Notion
// dependency: About isn't CMS-sourced content.

export const metadata: Metadata = {
  title: "About",
  description:
    "Design leader based in Portland, Oregon — currently Head of Product Design Function at Lithia & Driveway, co-founder of AI Portland.",
};

const FACTS = [
  { label: "Role", value: "Head of Product Design Function, Lithia & Driveway" },
  { label: "Based", value: "Portland, Oregon" },
  { label: "Also", value: "Co-founder, AI Portland" },
  { label: "Also", value: "VP of Engagement, AIGA Portland" },
  { label: "Also", value: "Co-host, (Super)charged by AI" },
  { label: "Neighborhood", value: "North Portland, 10+ years" },
];

export default function AboutPage() {
  return (
    <SiteContent>
      <PageIntro title="About" intro={ABOUT_INTRO} />

      <section className={styles.hero}>
        <h2 className={styles.heading}>Design has always been about more than pixels and patterns.</h2>
        <Image
          className={styles.portrait}
          src="/assets/images/about-portrait.png"
          alt="J. Nicole Mors"
          width={2500}
          height={2253}
          priority
          sizes="(max-width: 780px) 70vw, 360px"
        />
      </section>

      <section className={styles.body}>
        <aside>
          <ul className={styles.factList}>
            {FACTS.map((fact) => (
              <li key={fact.label + fact.value}>
                <span>{fact.label}</span>
                <span>{fact.value}</span>
              </li>
            ))}
          </ul>
          <p className={styles.emailLink}>
            <a href="mailto:nicolemors@gmail.com">Email me →</a>
          </p>
        </aside>

        <div className={styles.prose}>
          <p>
            I&apos;m Nicole — a design leader who&apos;s spent over a decade building bridges between
            product design, user experience, and design systems. I get excited about creating digital
            experiences that drive business results while keeping people front and center. To me, design
            leadership means building environments where systems and people can both actually thrive.
            Everything we do in design comes back to people in the end — how they feel, how they connect,
            how they grow.
          </p>
          <p>
            As Head of the Product Design Function at Lithia &amp; Driveway, I lead the team reimagining
            how people buy and sell cars online — across consumer e-commerce and, more recently, the
            enterprise tools that hundreds of dealerships run on every day. We&apos;ve built out Sequoia,
            our design system; set the design direction for how AI shows up across the product; and
            changed how the org thinks about what design is for. None of that happened because one person
            had a good idea. It happened because we built the systems and the team to make good ideas
            repeatable.
          </p>
          <p>
            When I&apos;m not at Driveway, you&apos;ll find me nurturing Portland&apos;s design and tech
            communities. I co-founded AI Portland to build an inclusive space where people can learn,
            connect, and figure out this technology together — because I believe anyone building with AI
            has a responsibility to help shape how it gets understood and used, not just ship it and move
            on. I also serve as VP of Engagement for AIGA Portland, helping create spaces for designers
            here to learn and grow.
          </p>
          <p>
            Outside of work, I&apos;m usually mentoring up-and-coming designers, poking at some new tool,
            or hanging out with my kids and my dogs — probably with my nose in a book. I&apos;m a proud
            Portlander, and I believe in this city in all its messy weirdness. I&apos;ve called North
            Portland home for over a decade.
          </p>
          <p className={styles.pull}>PS: We&apos;ve got the best bridge in town. Just saying.</p>
        </div>
      </section>
    </SiteContent>
  );
}
