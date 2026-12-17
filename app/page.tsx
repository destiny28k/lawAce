import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import StartHere from "@/components/StartHere";
import Library, { type LibNote } from "@/components/Library";
import Quotes from "@/components/Quotes";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { listNotes, paperCounts } from "@/lib/notes";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Notes change whenever one is uploaded, so render on each request.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [rows, counts] = await Promise.all([listNotes(), paperCounts()]);
  const notes: LibNote[] = rows.map((n) => ({
    slug: n.slug,
    title: n.title,
    summary: n.summary,
    type: n.type,
    subject: n.subject,
    paper: n.paper,
    author: n.author,
    semester: n.semester,
  }));

  return (
    <>
      <Header />
      <main>
        <Hero have={[...new Set(notes.map((n) => n.type))]} />
        <StartHere counts={counts} />
        <Ticker />
        <Library notes={notes} />
        <Quotes />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
