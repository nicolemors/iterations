// Fixed site structure — not Notion data.

// No resume page/file exists yet, so it points at LinkedIn for now.
export const RESUME_HREF = "https://www.linkedin.com/in/nicolemors";
export const GOODREADS_HREF = "https://www.goodreads.com/nicole_mors";

export const NAV_LINKS = [
  { href: "/work", label: "Work" },
  // Not a page: jumps to the Afterword footer on whatever page you're on.
  { href: "#about", label: "About" },
  { href: "/writing", label: "Writing" },
] as { href: string; label: string; external?: boolean }[];

// The Afterword on the Homepage page only names these; the destinations live here.
// A name without an entry (the Notion line still says "Résumé") is left out of the footer.
export const CONTACT_HREFS: Record<string, string> = {
  Email: "mailto:nicolemors@gmail.com",
  LinkedIn: "https://www.linkedin.com/in/nicolemors",
};
