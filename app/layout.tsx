import type { Metadata } from "next";
import { Caveat, Geist_Mono, Playfair_Display, Roboto } from "next/font/google";
import "./globals.css";

/** Roboto for everything: headings, body and reading text. */
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

/** Playfair Display, for the LawAce wordmark only. */
const playfair = Playfair_Display({ variable: "--font-logo", subsets: ["latin"], weight: ["600"] });

const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["500"] });

const SITE_URL = "https://lawace.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "LawAce — The law, annotated",
  description:
    "Past papers, bare acts and the official syllabus for every Mumbai University LLB and BA LLB paper, sorted by semester. Free, no sign-up.",
  openGraph: { siteName: "LawAce", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${playfair.variable} ${geistMono.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
