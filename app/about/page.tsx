import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, ORG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About LawAce: Free Notes for Mumbai University Law Students",
  description: "LawAce is a free library of notes, past papers, bare acts and syllabus for Mumbai University LLB and BA LLB students, started by a law student.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <Header />
      <main className="wrap note-page seo-page">
        <JsonLd data={[ORG, breadcrumbs([["Home", "/"], ["About", "/about"]])]} />
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> <span>/</span> About</nav>
        <div className="eyebrow"><b>●</b> About LawAce</div>
        <h1>A free law library, <em>by a law student</em></h1>
        <div className="prose">
          <p>LawAce is a free study library for law students at the University of Mumbai. It puts the things you need before an exam in one place, sorted by course, semester and paper: notes, past question papers, bare acts and the official syllabus and exam rules.</p>
          <p>It was started by Shahbaz Khan, an LLB student, who writes the subject notes on the site. Everything is free to read and download, with no sign-up.</p>
          <h2>What you will find</h2>
          <ul>
            <li><Link href="/mumbai-university-llb">Semester-wise pages</Link> for LLB (3 years) and BA LLB, with every paper in the CBCS syllabus.</li>
            <li>Past question papers from the last five years.</li>
            <li>Bare acts, including the <Link href="/notes/the-bharatiya-nyaya-sanhita-2023">Bharatiya Nyaya Sanhita</Link>, <Link href="/notes/the-bharatiya-nagarik-suraksha-sanhita-2023">BNSS</Link> and <Link href="/notes/the-bharatiya-sakshya-adhiniyam-2023">BSA</Link>.</li>
            <li><Link href="/guides">Guides</Link> to the new criminal laws, with old-to-new section tables.</li>
          </ul>
          <h2>A note on accuracy</h2>
          <p>We check every document against its official source, but study material is not legal advice. Always confirm the current law in the bare act, and talk to an advocate for a real legal problem.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
