import { getHomepageContent } from "@/lib/notion/homepage";
import { CONTACT_HREFS, GOODREADS_HREF } from "@/lib/site";
import { GaryHead } from "@/components/home/doodles/GaryHead";
import doodleStyles from "@/components/home/doodles/doodles.module.css";
import { ClosingCta } from "./ClosingCta";

interface SiteFooterProps {
  /** Gary's head beside the contact links (the Work page's footer, Figma 505:20226). */
  gary?: boolean;
}

/** The pink Afterword band on every page, sourced from the Homepage page in Notion. */
export async function SiteFooter({ gary = false }: SiteFooterProps) {
  const chapters = await getHomepageContent();
  // The one unnumbered chapter; its name is free to change in Notion.
  const afterword = chapters.find((c) => !c.number);
  if (!afterword) return null;

  const [heading = "", ...paragraphs] = afterword.paragraphs;
  const [cta] = afterword.sections;
  const [contactLine = ""] = cta?.paragraphs ?? [];

  const contacts = contactLine.split(" · ").flatMap((rawLabel) => {
    // The Notion page spells it "Résumé"; the site uses "Resume" throughout.
    const label = rawLabel.normalize("NFD").replace(/\p{Diacritic}/gu, "");
    const href = CONTACT_HREFS[label];
    return href ? [{ label, href }] : [];
  });

  return (
    <ClosingCta
      prefix={afterword.prefix}
      name={afterword.name}
      heading={heading}
      paragraphs={paragraphs}
      phraseLinks={{ "a good book": GOODREADS_HREF }}
      ctaHeading={cta?.heading ?? ""}
      portraitSrc="/assets/images/closing-cta-portrait.png"
      portraitAlt="J. Nicole Mors"
      contacts={contacts}
      doodle={gary ? <GaryHead className={doodleStyles.atFooterGary} /> : undefined}
    />
  );
}
