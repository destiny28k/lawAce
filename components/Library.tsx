"use client";

import { useEffect, useState } from "react";
import { groupPyq, yearLabel, yearSpan } from "@/lib/pyq";
import { OPEN_SUBJECT_EVENT, OPEN_TAB_EVENT, ROMAN, SEARCH_EVENT, SUBJECTS, TYPE_LABEL, subjectColor, type NoteType } from "@/lib/data";

/** A published note, as the library card needs it. */
export type LibNote = {
  slug: string;
  title: string;
  summary: string;
  type: NoteType;
  subject: string | null;
  paper: string;
  author: string;
  semester: number;
  /** Set on a single-year past paper, e.g. "2025-26". */
  year: string | null;
};

/** One card: a document, or a paper's past papers with a button per exam year. */
type Item =
  | { kind: "doc"; key: string; n: LibNote; text: string }
  | { kind: "set"; key: string; n: LibNote; text: string; name: string; years: LibNote[]; all: LibNote | null };

/** Two rows of three cards, then "Load more" adds two rows at a time. */
const PAGE = 6;

const YEAR = ["First", "First", "Second", "Second", "Third", "Third"];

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
  const [query, setQuery] = useState("");
  // Past papers open on semester cards; picking one narrows the list to that semester.
  const [sem, setSem] = useState<number | null>(null);

  // The "Start here" picker opens a subject by sending this event.
  useEffect(() => {
    const onOpen = (e: Event) => {
      setSubject((e as CustomEvent<string>).detail);
      setTab("all");
      setQuery("");
      document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
    };
    // The hero's quick-start tiles switch the note type the same way.
    const onTab = (e: Event) => {
      setTab((e as CustomEvent<NoteType>).detail);
      setSubject(null);
      setQuery("");
    };
    // The hero search box sends a query; every word must appear in the title, paper or subject.
    const onSearch = (e: Event) => {
      setQuery((e as CustomEvent<string>).detail);
      setSubject(null);
      setTab("all");
      document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener(SEARCH_EVENT, onSearch);
    window.addEventListener(OPEN_SUBJECT_EVENT, onOpen);
    window.addEventListener(OPEN_TAB_EVENT, onTab);
    return () => {
      window.removeEventListener(OPEN_SUBJECT_EVENT, onOpen);
      window.removeEventListener(OPEN_TAB_EVENT, onTab);
      window.removeEventListener(SEARCH_EVENT, onSearch);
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
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  // Each paper's past papers share one card; the all-years PDF (or the newest year) speaks for it.
  const items: Item[] = [];
  const sets = new Map(groupPyq(notes).map((s) => [(s.all ?? s.years[0]).paper, s]));
  for (const n of notes) {
    if (n.type !== "pyq") {
      items.push({ kind: "doc", key: n.slug, n, text: `${n.title} ${n.paper} ${n.subject ?? ""}` });
      continue;
    }
    const s = sets.get(n.paper);
    if (!s) continue;
    sets.delete(n.paper);
    const all = [...s.years, ...(s.all ? [s.all] : [])];
    items.push({
      kind: "set", key: `pyq|${n.paper}`, n: s.all ?? s.years[0], name: s.name, years: s.years, all: s.all,
      text: `${s.name} ${n.paper} ${n.subject ?? ""} ${all.map((d) => d.title).join(" ")}`,
    });
  }
  const matches = (it: Item) => words.every((w) => it.text.toLowerCase().includes(w));
  const bySem = tab === "pyq" && !subject && !query;
  const visible = items.filter(
    (it) =>
      (tab === "all" || it.n.type === tab) &&
      (!subject || it.n.subject === subject || it.n.paper === subject) &&
      matches(it) &&
      (!bySem || !sem || it.n.semester === sem),
  );
  // Our own subject notes come first; everything else keeps its order.
  if (tab === "all") visible.sort((a, b) => Number(b.n.type === "notes") - Number(a.n.type === "notes"));
  // Start again at two rows whenever the filter changes.
  const filterKey = `${tab}|${subject}|${query}|${sem}`;
  const [shown, setShown] = useState({ key: filterKey, n: PAGE });
  const limit = shown.key === filterKey ? shown.n : PAGE;
  const left = visible.length - limit;
  const pyqSems = [1, 2, 3, 4, 5, 6]
    .map((s) => ({ s, n: items.filter((x) => x.kind === "set" && x.n.semester === s).length }))
    .filter((x) => x.n > 0);
  // Only offer tabs for types that have something published.
  const tabs = TABS.filter((t) => t.key === "all" || notes.some((n) => n.type === t.key));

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
            <h2>Everything for<br />your <em>paper.</em></h2>
          </div>
          <p>Past papers from the last three years, bare acts and the official syllabus, each filed under the paper it belongs to. Notes are added as they&apos;re ready.</p>
        </div>
        <div className="lib-top">
          <div className="tabs">
            {tabs.map((t) => (
              <button key={t.key} className={tab === t.key ? "on" : ""} onClick={() => setTab(t.key)}>
                {t.label}
              </button>
            ))}
          </div>
          {query ? (
            <div className="filter-pill">
              Search: <b>{query}</b>
              <b role="button" onClick={() => setQuery("")} aria-label="Clear search"> ×</b>
            </div>
          ) : (
            <div className="filter-pill">
              Subject: <b>{subject ?? "All"}</b>
              {subject && (
                <b role="button" onClick={() => setSubject(null)} aria-label="Clear subject"> ×</b>
              )}
            </div>
          )}
        </div>
        {bySem && (
          <div className="semgrid">
            {pyqSems.map(({ s, n }) => (
              <button
                key={s}
                className={`semcard ${sem === s ? "on" : ""}`}
                onClick={() => setSem(sem === s ? null : s)}
                aria-pressed={sem === s}
              >
                <span className="k">Semester</span>
                <span className="v">Sem {ROMAN[s - 1]}</span>
                <span className="m">{YEAR[s - 1]} year · {n} {n === 1 ? "paper" : "papers"}</span>
                <span className="m ba">BA LLB Sem {ROMAN[s + 3]}</span>
              </button>
            ))}
          </div>
        )}
        {bySem && sem && (
          <div className="semhead">
            <button onClick={() => setSem(null)}>← All semesters</button>
            <span>Sem {ROMAN[sem - 1]} · {visible.length} papers from the last three years</span>
          </div>
        )}
        <div className="grid">
          {visible.slice(0, limit).map((it) => {
            const n = it.n;
            return (
              <article className="card" key={it.key}>
                <div className="row">
                  <span className="ty">{TYPE_LABEL[n.type]} · {n.subject ?? n.paper}</span>
                  <button
                    className={`save ${saved.has(it.key) ? "on" : ""}`}
                    aria-label="Save note"
                    onClick={() => toggleSave(it.key)}
                  >
                    <svg viewBox="0 0 16 16"><path d="M4 2h8v12l-4-3-4 3z" /></svg>
                  </button>
                </div>
                {it.kind === "set" ? (
                  <>
                    <h3><a href={`/notes/${n.slug}`} className="card-link">{it.name}: past papers</a></h3>
                    <p className="sub">
                      Sem {ROMAN[n.semester - 1]} question papers
                      {it.years.length > 0 && <>, {it.years.length} {it.years.length === 1 ? "year" : "years"}: {yearSpan(it.years)}</>}. Pick a year.
                    </p>
                    <div className="yrs">
                      {it.years.map((d) => (
                        <a key={d.slug} href={`/notes/${d.slug}`}>{yearLabel(d)}</a>
                      ))}
                      {it.all && <a href={`/notes/${it.all.slug}`} className="all">All years</a>}
                    </div>
                  </>
                ) : (
                  <>
                    <h3><a href={`/notes/${n.slug}`} className="card-link">{n.title}</a></h3>
                    <p className="sub">{n.summary}</p>
                  </>
                )}
                <div className="foot">
                  <span className="by">
                    <i style={{ background: subjectColor(n.subject ?? "") }}>{n.author[0]}</i>
                    {n.author}
                  </span>
                  <span className="ver">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8 3 3 7-7" /></svg>
                    {n.type === "act" || n.type === "syllabus" || n.type === "pyq" ? "Official text" : n.type === "notes" ? "Free notes" : "Checked"}
                  </span>
                </div>
              </article>
            );
          })}
          {visible.length === 0 && (
            <p className="empty">
              {notes.length === 0
                ? "The first notes are going up now. Check back soon."
                : query
                  ? `Nothing matches "${query}" yet. Try an act or paper name, like "Contract" or "BNS".`
                  : `Nothing of this type${subject ? ` in ${subject}` : ""} yet. More is added every week.`}
            </p>
          )}
        </div>
        {left > 0 && (
          <div className="more">
            <button className="btn line" onClick={() => setShown({ key: filterKey, n: limit + PAGE })}>
              Load more <span>({left} more)</span>
            </button>
          </div>
        )}
      </section>
    </>
  );
}
