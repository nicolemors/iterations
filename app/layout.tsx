import type { Metadata } from "next";
import localFont from "next/font/local";
import { Reenie_Beanie } from "next/font/google";
import "./globals.css";

// Self-hosted via next/font/local rather than next/font/google: Google
// renamed these families to "Source Serif 4" / "Source Sans 3" in its own
// catalog, so next/font/google's typed helper doesn't expose the originals
// under their real names. The actual "Source Serif Pro" / "Source Sans Pro"
// font files are still published (fetched directly from Google's CDN) — the
// Figma design specifies these exact families, so we self-host the real
// thing rather than substitute the renamed successor.
const sourceSerifPro = localFont({
  src: [
    { path: "./fonts/source-serif-pro-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-serif-pro-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/source-serif-pro-600.woff2", weight: "600", style: "normal" },
    // The Work page's italic chapter deks (Figma: Source Serif Pro SemiBold Italic).
    { path: "./fonts/source-serif-pro-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/source-serif-pro-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-source-serif-pro",
  display: "swap",
});

const sourceSansPro = localFont({
  src: [
    { path: "./fonts/source-sans-pro-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-sans-pro-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-source-sans-pro",
  display: "swap",
});

// Stand-in for Figma Hand (Figma's own handwriting face, not licensed for the
// web) in the homepage's margin notes; closest match in the Google catalog.
const reenieBeanie = Reenie_Beanie({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-reenie-beanie",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Iterations of J. Nicole Mors",
    template: "%s — J. Nicole Mors",
  },
  description:
    "J. Nicole Mors builds design systems, product teams, and communities. Head of Product Design at Lithia & Driveway; co-founder of AI Portland.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSerifPro.variable} ${sourceSansPro.variable} ${reenieBeanie.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
