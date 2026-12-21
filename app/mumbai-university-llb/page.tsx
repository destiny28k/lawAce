import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Arrow from "@/components/Arrow";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { ROMAN } from "@/lib/data";
import { papersFor, shortName } from "@/lib/syllabus";
import { breadcrumbs, faqPage, semUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Mumbai University LLB & BA LLB Previous Year Question Papers, Notes PDF (Sem 1–6) | LawAce",
  description:
    "Free Mumbai University LLB and BA LLB study material, semester by semester: subjects, past question papers, bare acts, notes and the latest CBCS syllabus.",
  alternates: { canonical: "/mumbai-university-llb" },
};

const faqs = [
  {
    q: "How many semesters are there in Mumbai University LLB?",
    a: "The LLB (3 years) course has 6 semesters. The BA LLB (5 years) integrated course has 10, and its Semesters V to X follow the LLB Semester I to VI papers.",
  },
  {
    q: "Which syllabus does Mumbai University LLB follow now?",
    a: "The revised CBCS syllabus in effect from 2022-23, updated in July 2024 to replace the IPC, CrPC and Evidence Act papers with the Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita and Bharatiya Sakshya Adhiniyam.",
  },
  {
    q: "Are the notes and past papers on LawAce free?",
    a: "Yes. Every document on LawAce is free to read and download, with no sign-up.",
  },
];

export default function LlbHub() {
  return (
    <>
      <Header />
      <main className="wrap note-page seo-page">
        <JsonLd data={[breadcrumbs([["Home", "/"], ["Mumbai University LLB", "/mumbai-university-llb"]]), faqPage(faqs)]} />
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> <span>/</span> Mumbai University LLB</nav>
        <div className="eyebrow"><b>●</b> University of Mumbai · CBCS</div>
        <h1>Mumbai University LLB, <em>semester by semester</em></h1>
        <p className="note-sum">Pick your semester to see every paper in the syllabus with its bare acts, past papers and notes.</p>
        <div className="sem-grid">
          {[1, 2, 3, 4, 5, 6].map((s) => (
            <Link key={s} href={semUrl(s)} className="sem-card">
              <span className="sc-top">
                <span className="sc-n">Sem {s}</span>
                <span className="sc-ba">BA LLB Sem {s + 4}</span>
              </span>
              <span className="sc-sub">Semester {ROMAN[s - 1]} · {papersFor("mu", "llb3", s).length} subjects</span>
              <span className="chips">
                {papersFor("mu", "llb3", s).map((p) => (
                  <span key={p.name} className={p.elective ? "el" : ""} title={p.name}>
                    {shortName(p.name)}{p.elective ? " (elective)" : ""}
                  </span>
                ))}
              </span>
              <b>Papers, notes &amp; bare acts <Arrow /></b>
            </Link>
          ))}
        </div>
        <Faq faqs={faqs} />
      </main>
      <Footer />
    </>
  );
}
