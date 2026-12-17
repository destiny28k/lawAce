import type { Metadata } from "next";
import { Caveat, Geist_Mono, Playfair_Display, Roboto } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { ORG, SITE_URL } from "@/lib/seo";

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

/** Google Analytics 4. Loads only on the live domain, so local and workers.dev visits aren't counted. */
const GA_ID = "G-FKSC6424DX";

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
      <body>
        <JsonLd data={[ORG, { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: "LawAce", url: SITE_URL, inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#org` } }]} />
        {children}
        <Script id="ga" strategy="afterInteractive">{`
          if (location.hostname === "lawace.in") {
            var s = document.createElement("script"); s.async = true;
            s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_ID}";
            document.head.appendChild(s);
            window.dataLayer = window.dataLayer || [];
            window.gtag = function () { dataLayer.push(arguments); };
            gtag("js", new Date()); gtag("config", "${GA_ID}");
          }
        `}</Script>
      </body>
    </html>
  );
}
