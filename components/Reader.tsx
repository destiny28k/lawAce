"use client";

import { memo, useCallback, useRef, useState } from "react";
import { CITATIONS } from "@/lib/data";

type Pop = { id: string; left: number; top: number } | null;
type MarginNote = { head: string; body: string; by: string };

const OUTLINE = ["Introduction", "Ingredients of a valid contract", "Offer and acceptance", "Consideration", "Breach and remedies", "Quick revision"];

/** Static text: memoised so React never re-renders it over the user's highlights. */
const Body = memo(function Body({ onCite }: { onCite: (id: string | null, el?: HTMLElement) => void }) {
  const cite = (id: string, label: string) => (
    <span
      className="c"
      onMouseEnter={(e) => onCite(id, e.currentTarget)}
      onMouseLeave={() => onCite(null)}
    >
      {label}
    </span>
  );
  return (
    <>
      <div className="k">Law of Contract I · Unit 2</div>
      <h3>What makes an agreement a contract?</h3>
      <p>
        Under {cite("s10", "Section 10, ICA")}, every agreement is a contract if it is made by the free consent of
        parties competent to contract, for a lawful consideration and with a lawful object, and is not expressly
        declared void.
      </p>
      <p>
        A minor&apos;s agreement is void from the start. This was settled in {cite("mohori", "(1903) 30 IA 114")}: a
        mortgage executed by a minor could not be enforced, and the minor need not return the money advanced.
      </p>
      <p>
        An offer made to the world at large can be accepted by anyone who performs its conditions, as in{" "}
        {cite("carlill", "[1893] 1 QB 256")}. Communication of acceptance is then waived by the offeror&apos;s own
        conduct.
      </p>
    </>
  );
});

export default function Reader() {
  const section = useRef<HTMLElement>(null);
  const main = useRef<HTMLElement>(null);
  const [pop, setPop] = useState<Pop>(null);
  const [highlight, setHighlight] = useState(true);
  const [chapter, setChapter] = useState(1);
  const [notes, setNotes] = useState<MarginNote[]>([
    { head: "exam fav!", body: "A favourite in exams. Learn the five ingredients in order.", by: "You · 2 days ago" },
    { head: "compare", body: "Contrast Mohori Bibee with Section 68 (necessaries supplied to a minor).", by: "Ananya R. · Author" },
  ]);

  const addNote = (head: string, body: string) => setNotes((n) => [{ head, body, by: "You · just now" }, ...n]);

  const onCite = useCallback((id: string | null, el?: HTMLElement) => {
    if (!id || !el || !section.current) return setPop(null);
    const r = el.getBoundingClientRect();
    const w = section.current.getBoundingClientRect();
    setPop({ id, left: Math.min(r.left - w.left, w.width - 320), top: r.bottom - w.top + 10 });
  }, []);

  const onMouseUp = () => {
    if (!highlight || !main.current) return;
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    if (!main.current.contains(range.commonAncestorContainer)) return;
    try {
      const mark = document.createElement("mark");
      mark.style.cssText = "background:#F3DE8A;color:inherit;padding:0 1px";
      range.surroundContents(mark);
      sel.removeAllRanges();
      addNote("highlighted", `“${mark.textContent?.trim().slice(0, 80)}”`);
    } catch {
      /* selection crossed element boundaries; ignore */
    }
  };

  const c = pop ? CITATIONS[pop.id] : null;

  return (
    <section className="reader-sec" id="reader" ref={section} style={{ position: "relative" }}>
      <div className="wrap sec">
        <div className="sechead">
          <div>
            <div className="eyebrow"><b>§ 04</b> The reader</div>
            <h2>Read like<br />a <em>lawyer.</em></h2>
          </div>
          <p>Hover any citation to see the case in brief. Select a line to highlight it, and keep your own notes in the margin. They&apos;re all there next time you open it.</p>
        </div>
        <div className="reader rv">
          <aside className="r-side">
            <h5>Outline</h5>
            <ol>
              {OUTLINE.map((o, i) => (
                <li key={o} className={chapter === i ? "on" : ""} onClick={() => setChapter(i)}>{o}</li>
              ))}
            </ol>
            <div className="prog"><i style={{ width: `${18 + chapter * 16}%` }} /></div>
            <div className="prog-label">{18 + chapter * 16}% read · 14 min left</div>
          </aside>
          <article className="r-main" ref={main} onMouseUp={onMouseUp}>
            <div className="r-tools">
              <button className={highlight ? "on" : ""} onClick={() => setHighlight((h) => !h)}><i />Highlight</button>
              <button>Aa</button>
              <button>Export PDF</button>
            </div>
            <Body onCite={onCite} />
          </article>
          <aside className="r-notes">
            <h5>Margin notes · {notes.length}</h5>
            {notes.map((n, i) => (
              <div className="mn" key={notes.length - i}>
                <div className="h">{n.head}</div>
                {n.body}
                <small>{n.by.toUpperCase()}</small>
              </div>
            ))}
            <button
              className="addnote"
              onClick={() => addNote("remember", "Free consent is covered separately in Sections 13–22: coercion, undue influence, fraud and misrepresentation.")}
            >
              + Add a margin note
            </button>
          </aside>
        </div>
      </div>
      <div className={`pop ${pop ? "on" : ""}`} style={pop ? { left: pop.left, top: pop.top } : undefined}>
        {c && (
          <>
            <small>{c.court}</small>
            <b>{c.name}</b>
            <span>{c.gist}</span>
            <em>{c.link}</em>
          </>
        )}
      </div>
    </section>
  );
}
