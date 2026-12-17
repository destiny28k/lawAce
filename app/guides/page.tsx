import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Arrow from "@/components/Arrow";
import JsonLd from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides";
import { breadcrumbs } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Indian Law Guides: BNS, BNSS & BSA Explained | LawAce",
  description: "Plain-English guides to Indian law for students: IPC to BNS, CrPC to BNSS and Evidence Act to BSA section tables, and what changed in the new criminal laws.",
  alternates: { canonical: "/guides" },
};

export default function Guides() {
  return (
    <>
      <Header />
      <main className="wrap note-page seo-page">
        <JsonLd data={breadcrumbs([["Home", "/"], ["Guides", "/guides"]])} />
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> <span>/</span> Guides</nav>
        <div className="eyebrow"><b>●</b> Indian law, explained</div>
        <h1>Law guides, <em>in plain English</em></h1>
        <p className="note-sum">Quick answers and section tables for the questions law students ask most.</p>
        <div className="grid guide-grid">
          {GUIDES.map((g) => (
            <Link className="card" key={g.slug} href={`/guides/${g.slug}`}>
              <span className="ty">{g.eyebrow.split(" · ")[1] ?? "Guide"}</span>
              <h3>{g.h1}</h3>
              <p className="sub">{g.description}</p>
              <b className="go">Read the guide <Arrow /></b>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
