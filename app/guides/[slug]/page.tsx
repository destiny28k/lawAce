import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Arrow from "@/components/Arrow";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { GUIDES, getGuide } from "@/lib/guides";
import { breadcrumbs, faqPage, ORG, SITE_URL } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const title = `${g.title} | LawAce`;
  return {
    title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { title, description: g.description, type: "article", modifiedTime: g.updated },
  };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const date = new Date(g.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <Header />
      <main className="wrap note-page seo-page guide">
        <JsonLd
          data={[
            breadcrumbs([["Home", "/"], ["Guides", "/guides"], [g.h1, `/guides/${g.slug}`]]),
            faqPage(g.faqs),
            {
              "@type": "Article",
              headline: g.h1,
              description: g.description,
              dateModified: g.updated,
              mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
              author: { "@type": "Organization", name: "LawAce", url: SITE_URL },
              publisher: ORG,
              inLanguage: "en-IN",
            },
          ]}
        />
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/guides">Guides</Link> <span>/</span> {g.title.split(":")[0]}
        </nav>
        <div className="eyebrow"><b>●</b> {g.eyebrow}</div>
        <h1>{g.h1}</h1>
        <p className="muted small">Updated {date}</p>
        <div className="prose">
          {g.intro.map((p) => <p key={p}>{p}</p>)}
          {g.sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.table && (
                <div className="tbl">
                  <table>
                    <thead><tr>{s.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>{s.table.rows.map((r) => <tr key={r.join("|")}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {s.body.length > 1 ? <ul>{s.body.map((b) => <li key={b}>{b}</li>)}</ul> : s.body.map((b) => <p key={b}>{b}</p>)}
            </section>
          ))}
        </div>
        <Faq faqs={g.faqs} />
        <section className="paper-block">
          <h2>Read next</h2>
          <ul className="doc-list">
            {g.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}<Arrow /></Link></li>)}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
