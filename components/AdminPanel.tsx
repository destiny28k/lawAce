"use client";

import { useState } from "react";
import { COURSES, ROMAN, TYPE_LABEL, type NoteType } from "@/lib/data";
import { papersFor, type CourseId } from "@/lib/syllabus";

type Row = {
  id: number;
  slug: string;
  title: string;
  paper: string;
  course: string;
  semester: number;
  type: NoteType;
  created_at: string;
};

const TYPES = Object.entries(TYPE_LABEL) as [NoteType, string][];
const READY_COURSES = COURSES.filter((c) => papersFor("mu", c.id as CourseId, 1).length > 0);

/** Upload form plus the list of published notes. Mumbai University only, for now. */
export default function AdminPanel({ notes: initial }: { notes: Row[] }) {
  const [notes, setNotes] = useState(initial);
  const [course, setCourse] = useState<CourseId>("llb3");
  const [sem, setSem] = useState(1);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string; slug?: string } | null>(null);

  const max = COURSES.find((c) => c.id === course)!.sems;
  const papers = papersFor("mu", course, sem);

  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/notes", { method: "POST", body: new FormData(form) });
      const data = (await res.json()) as { slug?: string; id?: number; error?: string };
      if (!res.ok || !data.slug || !data.id) throw new Error(data.error ?? "Upload failed.");
      setMsg({ ok: true, text: "Published.", slug: data.slug });
      const fd = new FormData(form);
      setNotes((n) => [
        {
          id: data.id!,
          slug: data.slug!,
          title: String(fd.get("title")),
          paper: String(fd.get("paper")),
          course,
          semester: sem,
          type: fd.get("type") as NoteType,
          created_at: new Date().toISOString(),
        },
        ...n,
      ]);
      form.reset();
      setCourse(course);
      setSem(sem);
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  }

  async function remove(r: Row) {
    if (!confirm(`Delete "${r.title}" and its PDF? This can't be undone.`)) return;
    const res = await fetch(`/api/admin/notes/${r.id}`, { method: "DELETE" });
    if (res.ok) setNotes((n) => n.filter((x) => x.id !== r.id));
    else alert("Couldn't delete it. Refresh the page and try again.");
  }

  return (
    <div className="admin-grid">
      <form className="admin-card" onSubmit={upload}>
        <h1>Upload a note</h1>
        <input type="hidden" name="university" value="mu" />

        <label>Title<input name="title" required placeholder="Law of Crimes: Unit 1 notes" /></label>
        <label>Short summary<textarea name="summary" rows={2} placeholder="What it covers, in one line." /></label>

        <div className="admin-row">
          <label>
            Type
            <select name="type" defaultValue="notes">
              {TYPES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label>
            Course
            <select
              name="course"
              value={course}
              onChange={(e) => {
                const c = e.target.value as CourseId;
                setCourse(c);
                if (sem > COURSES.find((x) => x.id === c)!.sems) setSem(1);
              }}
            >
              {READY_COURSES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>
            Semester
            <select name="semester" value={sem} onChange={(e) => setSem(Number(e.target.value))}>
              {Array.from({ length: max }, (_, i) => <option key={i} value={i + 1}>Sem {ROMAN[i]}</option>)}
            </select>
          </label>
        </div>

        <label>
          Subject (Mumbai University syllabus)
          <select name="paper" required key={`${course}-${sem}`}>
            {papers.map((p) => <option key={p.name} value={p.name}>{p.name}{p.elective ? " (elective)" : ""}</option>)}
          </select>
        </label>

        <div className="admin-row">
          <label>Author shown<input name="author" placeholder="LawAce" /></label>
          <label>Pages<input name="pages" type="number" min={1} placeholder="Optional" /></label>
        </div>

        <label>PDF file (up to 50 MB)<input name="file" type="file" accept="application/pdf,.pdf" required /></label>

        <button className="btn dark" disabled={busy}>{busy ? "Uploading…" : "Publish note"}</button>
        {msg && (
          <p className={msg.ok ? "admin-ok" : "admin-err"}>
            {msg.text} {msg.slug && <a href={`/notes/${msg.slug}`} target="_blank" rel="noopener">View it</a>}
          </p>
        )}
      </form>

      <div className="admin-card">
        <h2>Published notes · {notes.length}</h2>
        {notes.length === 0 ? (
          <p className="admin-empty">Nothing yet. Your first upload shows up here and on the homepage.</p>
        ) : (
          <ul className="admin-list">
            {notes.map((r) => (
              <li key={r.slug}>
                <div>
                  <a href={`/notes/${r.slug}`} target="_blank" rel="noopener">{r.title}</a>
                  <small>
                    {TYPE_LABEL[r.type]} · {r.paper} · {COURSES.find((c) => c.id === r.course)?.name} Sem {ROMAN[r.semester - 1]}
                  </small>
                </div>
                <button onClick={() => remove(r)} aria-label={`Delete ${r.title}`}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
