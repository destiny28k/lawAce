"use client";

import { useState } from "react";
import { COURSES, OPEN_SUBJECT_EVENT, ROMAN, UNIVERSITIES, subjectColor } from "@/lib/data";
import { SYLLABUS_SOURCE, hasSyllabus, papersFor, type CourseId, type Paper } from "@/lib/syllabus";
import Arrow from "./Arrow";

/** Three plain steps so a first-time visitor knows exactly where their notes are. */
export default function StartHere({ counts }: { counts: Record<string, number> }) {
  const [uni, setUni] = useState<string | null>(null);
  const [course, setCourse] = useState<CourseId | null>(null);
  const [sem, setSem] = useState<number | null>(null);

  const c = COURSES.find((x) => x.id === course);
  const u = UNIVERSITIES.find((x) => x.id === uni);
  const done = u && c && sem;

  const chooseCourse = (id: CourseId) => {
    setCourse(id);
    const max = COURSES.find((x) => x.id === id)!.sems;
    if (sem && sem > max) setSem(null);
  };

  const open = (subject: string) =>
    window.dispatchEvent(new CustomEvent(OPEN_SUBJECT_EVENT, { detail: subject }));

  const papers = done ? papersFor(u.id, c.id, sem) : [];
  const core = papers.filter((p) => !p.elective);
  const electives = papers.filter((p) => p.elective);

  const row = (p: Paper) => {
    const key = p.same ?? p.name;
    const n = done ? (counts[`${u.id}|${key}`] ?? 0) : 0;
    return (
      <div key={p.name} className={`psub ${n ? "" : "soon"}`}>
        <i style={{ background: n && p.shelf ? subjectColor(p.shelf) : "#5C5446" }} />
        <span className="pn">{p.name}</span>
        {n ? (
          <button className="pgo" onClick={() => open(key)}>
            {n} {n === 1 ? "note" : "notes"} <Arrow />
          </button>
        ) : (
          <span className="pc">Notes coming soon</span>
        )}
      </div>
    );
  };

  return (
    <section className="wrap start" id="start">
      <div className="start-head">
        <div className="eyebrow"><b>Start here</b> Three clicks to your notes</div>
        <h2>Where are you <em>studying?</em></h2>
      </div>

      <div className="picker rv">
        <div className={`pstep ${!uni ? "now" : ""}`}>
          <div className="plabel"><i>1</i>Your university</div>
          <div className="plist">
            {UNIVERSITIES.map((x) => (
              <button
                key={x.id}
                className={`popt ${uni === x.id ? "on" : ""}`}
                disabled={!hasSyllabus(x.id)}
                onClick={() => setUni(x.id)}
              >
                <b>{x.name}</b>
                <span>{hasSyllabus(x.id) ? x.city : "Coming soon"}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={`pstep ${!uni ? "off" : !course ? "now" : ""}`}>
          <div className="plabel"><i>2</i>Your course</div>
          <div className="plist">
            {COURSES.map((x) => {
              const ready = !uni || hasSyllabus(uni, x.id);
              return (
                <button
                  key={x.id}
                  className={`popt ${course === x.id ? "on" : ""}`}
                  disabled={!uni || !ready}
                  onClick={() => chooseCourse(x.id)}
                >
                  <b>{x.name}</b>
                  <span>{ready ? `${x.sems} semesters` : "Coming soon"}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`pstep ${!course ? "off" : !sem ? "now" : ""}`}>
          <div className="plabel"><i>3</i>Your semester</div>
          <div className="sems">
            {Array.from({ length: c?.sems ?? 6 }, (_, i) => i + 1).map((n) => (
              <button key={n} className={`sem ${sem === n ? "on" : ""}`} disabled={!course} onClick={() => setSem(n)}>
                <small>Sem</small>
                {ROMAN[n - 1]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`presult ${done ? "on" : ""}`}>
        {done ? (
          <>
            <div className="ptitle">
              <div>
                <small>Your subjects</small>
                <b>{u.name} · {c.name} · Semester {ROMAN[sem - 1]}</b>
              </div>
              <button className="btn line" onClick={() => { setUni(null); setCourse(null); setSem(null); }}>Change</button>
            </div>
            <div className="psubs">{core.map(row)}</div>
            {electives.length > 0 && (
              <>
                <div className="pgroup">Electives · you pick one</div>
                <div className="psubs">{electives.map(row)}</div>
              </>
            )}
            <p className="psource">Subjects as per the {SYLLABUS_SOURCE[u.id]}.</p>
          </>
        ) : (
          <p className="phint">
            Pick all three and your semester&apos;s subjects show up here, straight from your university&apos;s syllabus.
            Mumbai University is ready now, with more universities on the way.
          </p>
        )}
      </div>
    </section>
  );
}
