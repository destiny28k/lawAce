import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Arrow from "@/components/Arrow";
import { COURSES, ROMAN, TYPE_LABEL, UNIVERSITIES, subjectColor } from "@/lib/data";
import { getNote, pastPapersFor, relatedNotes } from "@/lib/notes";
import { groupPyq, pyqName, yearLabel } from "@/lib/pyq";
import JsonLd from "@/components/JsonLd";
import PdfView from "@/components/PdfView";
import WhatsAppShare from "@/components/WhatsAppShare";
import { breadcrumbs, semUrl, SITE_URL } from "@/lib/seo";
import { akaFor, shortName } from "@/lib/syllabus";
import { guideForPaper } from "@/lib/guides";

export const dynamic = "force-dynamic";

const where = (n: { university: string; course: string; semester: number }) => {
  const u = UNIVERSITIES.find((x) => x.id === n.university)?.name ?? n.university;
  const c = COURSES.find((x) => x.id === n.course)?.name ?? n.course;
  return { u, c, s: n.semester ? `Semester ${ROMAN[n.semester - 1]}` : "All semesters" };
};

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const n = await getNote((await params).slug);
  if (!n) return { title: "Note not found · LawAce" };
  const w = where(n);
  // Students search short names ("labour law 2 question paper mumbai university"), so titles lead with them.
  const short = shortName(n.paper);
  const sem = n.semester ? ` Sem ${n.semester}` : "";
  const old = /\((IPC|CrPC|Evidence Act)\)/.test(n.title);
  const title =
    n.type === "pyq" && n.year
      ? `${old ? pyqName(n.title) : short} Question Paper ${n.year} · ${w.u} LLB${sem} | LawAce`
      : n.type === "pyq"
        ? `${short} Question Papers PDF · ${w.u} LLB${sem} | LawAce`
        : n.type === "notes"
          ? `${short} Notes PDF · ${w.u} LLB${sem} | LawAce`
          : n.type === "act"
            ? `${n.title} PDF · ${short} Bare Act | LawAce`
            : `${n.title} · ${n.paper} ${TYPE_LABEL[n.type].toLowerCase()} | LawAce`;
  const aka = akaFor(n.paper);
  const description =
    (n.summary || `${TYPE_LABEL[n.type]} for ${n.paper}, ${w.u} ${w.c} ${w.s}. Free to read and download on LawAce.`) +
    (aka.length ? ` For ${n.paper} (${aka.slice(0, 3).join(", ")}).` : "");
  return { title, description, alternates: { canonical: `/notes/${n.slug}` }, openGraph: { title, description, type: "article" } };
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const n = await getNote((await params).slug);
  if (!n) notFound();
  const w = where(n);
  const aka = akaFor(n.paper);
  const guide = guideForPaper(n.paper);
  const semLink = n.university === "mu" && n.course === "llb3" && n.semester >= 1 && n.semester <= 6 ? semUrl(n.semester) : null;
  const [more, papers] = await Promise.all([relatedNotes(n), n.type === "pyq" ? pastPapersFor(n) : []]);
  const set = groupPyq(papers)[0];
  const choices = set ? [...set.years, ...(set.all ? [set.all] : [])] : [];
  const mb = !n.file_size ? null : n.file_size < 1048576 ? `${Math.max(1, Math.round(n.file_size / 1024))} KB` : `${(n.file_size / 1048576).toFixed(1)} MB`;

  return (
    <>
      <Header />
      <main className="wrap note-page">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/mumbai-university-llb">{w.u}</Link> <span>/</span> {w.c} <span>/</span>{" "}
          {semLink ? <Link href={semLink}>{w.s}</Link> : w.s}
        </nav>
        <JsonLd
          data={[
            breadcrumbs([
              ["Home", "/"],
              ["Mumbai University LLB", "/mumbai-university-llb"],
              ...(semLink ? ([[w.s, semLink]] as [string, string][]) : []),
              [n.title, `/notes/${n.slug}`],
            ]),
            {
              "@type": "LearningResource",
              name: n.title,
              description: n.summary || `${TYPE_LABEL[n.type]} for ${n.paper}`,
              url: `${SITE_URL}/notes/${n.slug}`,
              learningResourceType: TYPE_LABEL[n.type],
              educationalLevel: `${w.c}, ${w.s}`,
              about: n.paper,
              inLanguage: "en-IN",
              isAccessibleForFree: true,
              author: { "@type": n.author === "LawAce" ? "Organization" : "Person", name: n.author },
              ...(n.pages ? { numberOfPages: n.pages } : {}),
              encoding: { "@type": "MediaObject", contentUrl: `${SITE_URL}/files/${n.slug}.pdf`, encodingFormat: "application/pdf" },
            },
          ]}
        />

        <div className="note-head">
          <div>
            <div className="eyebrow">
              <b style={{ color: subjectColor(n.subject ?? "") }}>●</b> {TYPE_LABEL[n.type]} · {n.paper}
            </div>
            <h1>{n.title}</h1>
            {n.summary && <p className="note-sum">{n.summary}</p>}
            {aka.length > 0 && (
              <p className="aka">
                {w.u} LLB{n.semester ? ` Sem ${n.semester}` : ""} · {n.paper}, also called {aka.join(", ")}.
              </p>
            )}
            {guide && (
              <p className="iq-link">
                <Link href={`/guides/${guide.slug}`}>{shortName(n.paper)} important questions from past papers →</Link>
              </p>
            )}
            <ul className="note-meta">
              <li><span>By</span>{n.author}</li>
              <li><span>Course</span>{w.c}, {w.s}</li>
              {n.pages ? <li><span>Pages</span>{n.pages}</li> : null}
              {mb && <li><span>Size</span>{mb}</li>}
            </ul>
          </div>
          <div className="note-actions">
            <a className="btn dark" href={`/files/${n.slug}.pdf?download`}>Download PDF <Arrow /></a>
            <a className="btn line" href={`/files/${n.slug}.pdf`} target="_blank" rel="noopener">Open full screen</a>
            <WhatsAppShare
              text={`📚 ${n.year && !/\((IPC|CrPC|Evidence Act)\)/.test(n.title) ? `${shortName(n.paper)} question paper ${n.year}` : n.title} (${w.u} LLB${n.semester ? ` Sem ${n.semester}` : ""}): free PDF on LawAce`}
              url={`${SITE_URL}/notes/${n.slug}`}
            />
          </div>
        </div>

        {choices.length > 1 && (
          <nav className="yr-switch" aria-label={`${set.name} question papers by year`}>
            <span>Exam year</span>
            {choices.map((d) =>
              d.slug === n.slug ? (
                <b key={d.slug} aria-current="page">{yearLabel(d)}</b>
              ) : (
                <Link key={d.slug} href={`/notes/${d.slug}`}>{yearLabel(d)}</Link>
              ),
            )}
          </nav>
        )}

        {n.type !== "notes" &&
          more.filter((m) => m.type === "notes").map((m) => (
            <div className="note-callout" key={m.slug}>
              <span>📘 Revising this paper? <b>Read our free notes for {m.title.split(":")[0]}.</b></span>
              <Link className="btn dark" href={`/notes/${m.slug}`}>Read the notes <Arrow /></Link>
            </div>
          ))}

        <PdfView src={`/files/${n.slug}.pdf`} title={n.title} />

        {more.length > 0 && (
          <section className="note-more">
            <h2>More for <em>{n.paper}</em></h2>
            <div className="grid">
              {more.map((m) => (
                <a className="card" key={m.slug} href={`/notes/${m.slug}`}>
                  <span className="ty">{TYPE_LABEL[m.type]}</span>
                  <h3>{m.title}</h3>
                  {m.summary && <p className="sub">{m.summary}</p>}
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
