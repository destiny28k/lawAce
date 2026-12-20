import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Arrow from "@/components/Arrow";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import WhatsAppShare from "@/components/WhatsAppShare";
import { ROMAN, TYPE_LABEL } from "@/lib/data";
import { papersFor } from "@/lib/syllabus";
import { notesForSemester, type NoteRow } from "@/lib/notes";
import { groupPyq, yearLabel } from "@/lib/pyq";
import { guideForPaper } from "@/lib/guides";
import { breadcrumbs, faqPage, semUrl, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const parse = (s: string) => {
  const m = /^semester-([1-6])$/.exec(s);
  return m ? Number(m[1]) : null;
};

export async function generateMetadata({ params }: PageProps<"/mumbai-university-llb/[sem]">): Promise<Metadata> {
  const sem = parse((await params).sem);
  if (!sem) return {};
  const r = ROMAN[sem - 1];
  // Students type "sem 5" and short paper names ("labour law 2", "cpc"), so both go in.
  const shorts = papersFor("mu", "llb3", sem).map((p) => p.aka?.[0] ?? p.name);
  const title = `Mumbai University LLB Sem ${sem} (Sem ${r}) Question Papers, Notes PDF & Syllabus | LawAce`;
  const description = `Free Mumbai University LLB Sem ${sem} previous year question papers, notes PDF, bare acts and syllabus for ${shorts.join(", ")}. Also for BA LLB Sem ${sem + 4}.`;
  return { title, description, alternates: { canonical: semUrl(sem) }, openGraph: { title, description } };
}

const firstName = (p: string) => p.split(",")[0].split(" and ")[0].trim();

function faqsFor(sem: number, papers: string[], docs: NoteRow[]) {
  const r = ROMAN[sem - 1];
  const pyq = docs.filter((d) => d.type === "pyq" && d.year).length;
  const acts = docs.filter((d) => d.type === "act").length;
  return [
    {
      q: `What are the subjects in Mumbai University LLB Sem ${r}?`,
      a: `LLB (3 years) Semester ${r} under the revised CBCS syllabus has these papers: ${papers.join("; ")}.`,
    },
    {
      q: `Where can I get Mumbai University LLB Sem ${r} question papers?`,
      a: pyq
        ? `LawAce has ${pyq} past question papers for Semester ${r}, one PDF per exam year (plus every year in one PDF), free to read and download, with no sign-up.`
        : `We are adding Semester ${r} past papers. Until then, check the bare acts and syllabus linked on this page.`,
    },
    {
      q: `Which bare acts do I need for LLB Sem ${r}?`,
      a: acts
        ? `There are ${acts} bare acts linked to Semester ${r} papers on this page, including ${docs.filter((d) => d.type === "act").slice(0, 3).map((d) => d.title).join(", ")}.`
        : `The acts for each paper are listed in the syllabus document linked on this page.`,
    },
    {
      q: `Is BA LLB Sem ${sem + 4} the same as LLB Sem ${r}?`,
      a: `Yes. In the Mumbai University syllabus, BA LLB (5 years) Semesters V to X follow the LLB (3 years) Semester I to VI papers, so BA LLB Sem ${sem + 4} students can use this page. A few BA LLB paper titles are worded slightly differently.`,
    },
    {
      q: `How is the LLB Sem ${r} exam marked?`,
      a: `Under the CBCS scheme most students write the 75:25 pattern (75 marks for the semester-end exam, 25 for internal assessment, 40% to pass), while some older batches still write 60:40. Our LLB examination pattern 2024-25 document lists which applies to you.`,
    },
  ];
}

export default async function SemesterPage({ params }: PageProps<"/mumbai-university-llb/[sem]">) {
  const sem = parse((await params).sem);
  if (!sem) notFound();
  const r = ROMAN[sem - 1];
  const papers = papersFor("mu", "llb3", sem);
  const docs = await notesForSemester(sem);
  const faqs = faqsFor(sem, papers.map((p) => p.name), docs);
  const forPaper = (name: string) => docs.filter((d) => d.paper === name);
  const unmatched = docs.filter((d) => !papers.some((p) => p.name === d.paper));

  return (
    <>
      <Header />
      <main className="wrap note-page seo-page">
        <JsonLd
          data={[
            breadcrumbs([["Home", "/"], ["Mumbai University LLB", "/mumbai-university-llb"], [`Semester ${r}`, semUrl(sem)]]),
            faqPage(faqs),
            {
              "@type": "CollectionPage",
              name: `Mumbai University LLB Semester ${r} study material`,
              url: `${SITE_URL}${semUrl(sem)}`,
              hasPart: docs.map((d) => ({ "@type": "LearningResource", name: d.title, url: `${SITE_URL}/notes/${d.slug}` })),
            },
          ]}
        />
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/mumbai-university-llb">Mumbai University LLB</Link> <span>/</span> Semester {r}
        </nav>
        <div className="eyebrow"><b>●</b> LLB (3 years) · BA LLB Sem {sem + 4}</div>
        <h1>Mumbai University LLB <em>Sem {r}</em> (Sem {sem}) question papers, notes and syllabus</h1>
        <p className="note-sum">
          Everything for Semester {r} in one place: the {papers.length} papers in the revised CBCS syllabus, and for each one the bare acts,
          past question papers and notes we have. Free to read and download.
        </p>

        <WhatsAppShare
          text={`📚 Mumbai University LLB Sem ${sem} (BA LLB Sem ${sem + 4}): free question papers year-wise, notes PDF, bare acts and syllabus on LawAce`}
          url={`${SITE_URL}${semUrl(sem)}`}
          label="Share this semester on WhatsApp"
        />

        <div className="sem-nav">
          {ROMAN.slice(0, 6).map((x, i) => (
            <Link key={x} href={semUrl(i + 1)} className={i + 1 === sem ? "on" : ""}>Sem {x}</Link>
          ))}
        </div>

        {papers.map((p) => {
          const items = forPaper(p.name);
          return (
            <section className="paper-block" key={p.name}>
              <h2>{p.name}{p.elective && <small> · elective</small>}</h2>
              {p.aka && (
                <p className="aka">
                  {p.aka[0]} question papers, notes PDF, bare acts and syllabus for Mumbai University LLB Sem {sem}
                  {p.aka.length > 1 && <>. Also called {p.aka.slice(1).join(", ")}</>}.
                </p>
              )}
              {items.length ? (
                <ul className="doc-list">
                  {items.filter((d) => d.type === "notes").map((d) => (
                    <li key={d.slug}>
                      <Link href={`/notes/${d.slug}`}>
                        <span className={`ty ty-${d.type}`}>{TYPE_LABEL[d.type]}</span>
                        {d.title}
                        <Arrow />
                      </Link>
                    </li>
                  ))}
                  {groupPyq(items).map((set) => (
                    <li key={`pyq-${p.name}`} className="pyq-row">
                      <span className="ty ty-pyq">{TYPE_LABEL.pyq}</span>
                      <span className="pyq-name">{p.aka?.[0] ?? set.name} question papers</span>
                      <span className="yrs">
                        {set.years.map((d) => (
                          <Link key={d.slug} href={`/notes/${d.slug}`}>{yearLabel(d)}</Link>
                        ))}
                        {set.all && <Link href={`/notes/${set.all.slug}`} className="all">All years</Link>}
                        {guideForPaper(p.name) && <Link href={`/guides/${guideForPaper(p.name)!.slug}`} className="all">Important questions</Link>}
                      </span>
                    </li>
                  ))}
                  {items.filter((d) => d.type !== "pyq" && d.type !== "notes").map((d) => (
                    <li key={d.slug}>
                      <Link href={`/notes/${d.slug}`}>
                        <span className={`ty ty-${d.type}`}>{TYPE_LABEL[d.type]}</span>
                        {d.title}
                        <Arrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">Notes for {firstName(p.name)} are coming soon. Use the syllabus to plan your reading meanwhile.</p>
              )}
            </section>
          );
        })}

        {unmatched.length > 0 && (
          <section className="paper-block">
            <h2>More for Semester {r}</h2>
            <ul className="doc-list">
              {unmatched.map((d) => (
                <li key={d.slug}>
                  <Link href={`/notes/${d.slug}`}><span className={`ty ty-${d.type}`}>{TYPE_LABEL[d.type]}</span>{d.title}<Arrow /></Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Faq faqs={faqs} />

        <p className="seo-next">
          Also see: <Link href="/notes/mumbai-university-llb-syllabus-sem-i-to-x-cbcs">full LLB syllabus, Sem I–X</Link> ·{" "}
          <Link href="/notes/llb-examination-pattern-from-2024-25">exam pattern 2024-25</Link> · <Link href="/guides">law guides</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
