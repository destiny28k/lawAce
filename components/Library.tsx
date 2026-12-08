"use client";

import { useEffect, useState } from "react";
import { OPEN_SUBJECT_EVENT, OPEN_TAB_EVENT, ROMAN, SUBJECTS, TYPE_LABEL, subjectColor, type NoteType } from "@/lib/data";

/** A published note, as the library card needs it. */
export type LibNote = {
  slug: string;
  title: string;
  summary: string;
  type: NoteType;
  subject: string | null;
  paper: string;
  author: string;
};

type Tab = "all" | NoteType;

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "brief", label: "Case briefs" },
  { key: "notes", label: "Subject notes" },
  { key: "pyq", label: "Past papers" },
  { key: "moot", label: "Moot memos" },
  { key: "act", label: "Bare acts" },
  { key: "syllabus", label: "Syllabus" },
];

/** The subject shelf and the note library share one filter, so they live together. */
export default function Library({ notes }: { notes: LibNote[] }) {
  const [subject, setSubject] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("all");
  const [saved, setSaved] = useState<Set<string>>(new Set());

  // The "Start here" picker opens a subject by sending this event.
  useEffect(() => {
    const onOpen = (e: Event) => {
      setSubject((e as CustomEvent<string>).detail);
      setTab("all");
      document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
    };
    // The hero's quick-start tiles switch the note type the same way.
    const onTab = (e: Event) => {
      setTab((e as CustomEvent<NoteType>).detail);
      setSubject(null);
    };
    window.addEventListener(OPEN_SUBJECT_EVENT, onOpen);
    window.addEventListener(OPEN_TAB_EVENT, onTab);
    return () => {
      window.removeEventListener(OPEN_SUBJECT_EVENT, onOpen);
      window.removeEventListener(OPEN_TAB_EVENT, onTab);
    };
  }, []);

  const pick = (name: string) => {
    const same = subject === name;
    setSubject(same ? null : name);
    if (!same) {
      setTimeout(() => document.getElementById("library")?.scrollIntoView({ behavior: "smooth" }), 450);
    }
  };

  const toggleSave = (title: string) =>
    setSaved((s) => {
      const n = new Set(s);
      if (n.has(title)) n.delete(title);
      else n.add(title);
      return n;
    });

  const current = SUBJECTS.find((s) => s.name === subject);
  const visible = notes.filter((n) => (tab === "all" || n.type === tab) && (!subject || n.subject === subject || n.paper === subject));

  return (
    <>
      <section className="wrap sec" id="shelf">
        <div className="sechead">
          <div>
            <div className="eyebrow"><b>§ 02</b> The shelf</div>
            <h2>Pull a subject<br />off the <em>shelf.</em></h2>
          </div>
          <p>Every subject in the LLB curriculum, from first semester to the bar exam. Pick a spine and the library below filters to it.</p>
        </div>
        <div className="shelfwrap rv">
          <div className="shelf">
            {SUBJECTS.map((s, i) => (
              <button
                key={s.name}
                className={`spine ${subject === s.name ? "on" : ""}`}
                style={{ background: s.color, height: `${86 + ((i * 37) % 14)}%` }}
                onClick={() => pick(s.name)}
                aria-pressed={subject === s.name}
              >
                <span className="no">{ROMAN[i]}</span>
                <span className={`t ${s.name.length > 20 ? "long" : ""}`}>{s.name}</span>
              </button>
            ))}
          </div>
          <div className="shelf-note">
            <span>Showing: <b>{subject ?? "All subjects"}</b></span>
            <span>
              {current ? "Its notes are listed below" : "Pick a spine to filter the library"}
            </span>
          </div>
        </div>
      </section>

      <section className="wrap" id="library" style={{ paddingBottom: 140 }}>
        <div className="sechead">
          <div>
            <div className="eyebrow"><b>§ 03</b> The library</div>
            <h2>Read what the<br /><em>toppers</em> read.</h2>
          </div>
          <p>Every note shows who wrote it and is checked by a senior before it goes up. Save the ones you need to your own folder for exam week.</p>
        </div>
        <div className="lib-top">
          <div className="tabs">
            {TABS.map((t) => (
              <button key={t.key} className={tab === t.key ? "on" : ""} onClick={() => setTab(t.key)}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="filter-pill">
            Subject: <b>{subject ?? "All"}</b>
            {subject && (
              <b role="button" onClick={() => setSubject(null)} aria-label="Clear subject"> ×</b>
            )}
          </div>
        </div>
        <div className="grid">
          {visible.map((n) => (
            <article className="card" key={n.slug}>
              <div className="row">
                <span className="ty">{TYPE_LABEL[n.type]} · {n.subject ?? n.paper}</span>
                <button
                  className={`save ${saved.has(n.slug) ? "on" : ""}`}
                  aria-label="Save note"
                  onClick={() => toggleSave(n.slug)}
                >
                  <svg viewBox="0 0 16 16"><path d="M4 2h8v12l-4-3-4 3z" /></svg>
                </button>
              </div>
              <h3><a href={`/notes/${n.slug}`} className="card-link">{n.title}</a></h3>
              <p className="sub">{n.summary}</p>
              <div className="foot">
                <span className="by">
                  <i style={{ background: subjectColor(n.subject ?? "") }}>{n.author[0]}</i>
                  {n.author}
                </span>
                <span className="ver">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8 3 3 7-7" /></svg>
                  Checked
                </span>
              </div>
            </article>
          ))}
          {visible.length === 0 && (
            <p className="empty">
              {notes.length === 0
                ? "The first notes are going up now. Check back soon."
                : `No notes of this type${subject ? ` in ${subject}` : ""} yet. More are added every week.`}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
