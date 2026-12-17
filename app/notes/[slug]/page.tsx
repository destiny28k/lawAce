import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Arrow from "@/components/Arrow";
import { COURSES, ROMAN, TYPE_LABEL, UNIVERSITIES, subjectColor } from "@/lib/data";
import { getNote, relatedNotes } from "@/lib/notes";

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
  const title = `${n.title} · ${n.paper} ${TYPE_LABEL[n.type].toLowerCase()} | LawAce`;
  const description =
    n.summary || `${TYPE_LABEL[n.type]} for ${n.paper}, ${w.u} ${w.c} ${w.s}. Free to read and download on LawAce.`;
  return { title, description, alternates: { canonical: `/notes/${n.slug}` }, openGraph: { title, description, type: "article" } };
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const n = await getNote((await params).slug);
  if (!n) notFound();
  const w = where(n);
  const more = await relatedNotes(n);
  const mb = !n.file_size ? null : n.file_size < 1048576 ? `${Math.max(1, Math.round(n.file_size / 1024))} KB` : `${(n.file_size / 1048576).toFixed(1)} MB`;

  return (
    <>
      <Header />
      <main className="wrap note-page">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/#start">{w.u}</Link> <span>/</span> {w.c} <span>/</span> {w.s}
        </nav>

        <div className="note-head">
          <div>
            <div className="eyebrow">
              <b style={{ color: subjectColor(n.subject ?? "") }}>●</b> {TYPE_LABEL[n.type]} · {n.paper}
            </div>
            <h1>{n.title}</h1>
            {n.summary && <p className="note-sum">{n.summary}</p>}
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
          </div>
        </div>

        {n.type !== "notes" &&
          more.filter((m) => m.type === "notes").map((m) => (
            <div className="note-callout" key={m.slug}>
              <span>📘 Revising this paper? <b>Read our free notes for {m.title.split(":")[0]}.</b></span>
              <Link className="btn dark" href={`/notes/${m.slug}`}>Read the notes <Arrow /></Link>
            </div>
          ))}

        <div className="pdf-frame">
          <iframe src={`/files/${n.slug}.pdf#view=FitH`} title={n.title} loading="lazy" />
        </div>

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
