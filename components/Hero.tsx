"use client";

import { useEffect, useRef, useState } from "react";
import { OPEN_TAB_EVENT, SEARCH_EVENT, SEARCH_HINTS, type NoteType } from "@/lib/data";
import Arrow from "./Arrow";

const FACES: [string, string][] = [["A", "#7A1F2B"], ["R", "#23324A"], ["M", "#3B4A2F"], ["K", "#B08D57"]];

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

type Need = { label: string; sub: string; href: string; tab?: NoteType; tint: string; ink: string; icon: React.ReactNode };

/** Tiles for a note type only show once that type has something published. */
const NEEDS: Need[] = [
  { label: "My semester", sub: "Pick your uni and sem", href: "#start", tint: "#F3E3E0", ink: "#7A1F2B", icon: icon("M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h6") },
  { label: "Case briefs", sub: "Facts, issue, held, ratio", href: "#library", tab: "brief", tint: "#E3E8F0", ink: "#23324A", icon: icon("M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z") },
  { label: "Past papers", sub: "Last 3 years, every paper", href: "#library", tab: "pyq", tint: "#E6ECDF", ink: "#3B4A2F", icon: icon("M9 11l2 2 4-4M5 3h14v18H5z") },
  { label: "Bare acts", sub: "Every act on your syllabus", href: "#library", tab: "act", tint: "#E3E8F0", ink: "#23324A", icon: icon("M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z") },
  { label: "Syllabus", sub: "Every paper, unit by unit", href: "#library", tab: "syllabus", tint: "#E6ECDF", ink: "#3B4A2F", icon: icon("M9 11l2 2 4-4M5 3h14v18H5z") },
  { label: "Exam pattern", sub: "Marks and rules for 2024-25", href: "/notes/llb-examination-pattern-from-2024-25", tint: "#FBF0D2", ink: "#8A6416", icon: icon("M13 2 4 14h7l-1 8 9-12h-7z") },
];

function openTab(tab: NoteType) {
  window.dispatchEvent(new CustomEvent(OPEN_TAB_EVENT, { detail: tab }));
}

function useTypedHint() {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, c = 0, deleting = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = SEARCH_HINTS[i];
      setText(s.slice(0, c));
      if (!deleting) {
        c++;
        if (c > s.length) {
          deleting = true;
          t = setTimeout(tick, 1800);
          return;
        }
      } else {
        c--;
        if (c < 0) {
          deleting = false;
          c = 0;
          i = (i + 1) % SEARCH_HINTS.length;
        }
      }
      t = setTimeout(tick, deleting ? 28 : 62);
    };
    tick();
    return () => clearTimeout(t);
  }, []);
  return text;
}

export default function Hero({ have }: { have: NoteType[] }) {
  const hint = useTypedHint();
  const needs = NEEDS.filter((n) => !n.tab || have.includes(n.tab)).slice(0, 4);
  const input = useRef<HTMLInputElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState({ a: false, b: false, margin: false, seal: false });

  useEffect(() => {
    const ts = [
      setTimeout(() => setMarks((m) => ({ ...m, seal: true })), 50),
      setTimeout(() => setMarks((m) => ({ ...m, a: true })), 900),
      setTimeout(() => setMarks((m) => ({ ...m, margin: true })), 1500),
      setTimeout(() => setMarks((m) => ({ ...m, b: true })), 1700),
    ];
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      ts.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const tilt = (e: React.MouseEvent) => {
    const r = stack.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    sheet.current!.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  return (
    <section className="wrap hero">
      <div>
        <div className="loved">
          <span className="faces" aria-hidden="true">
            {FACES.map(([l, c]) => <i key={l} style={{ background: c }}>{l}</i>)}
          </span>
          <span>Made by law students, for law students</span>
        </div>
        <h1>
          <span className="ln"><span>Law is tough.</span></span>
          <span className="ln"><span>Your notes <em>aren&apos;t.</em></span></span>
        </h1>
        <p className="lede">
          Past papers, bare acts and the official syllabus for every Mumbai University LLB paper, sorted by
          semester. Notes are on the way. Free, and no sign-up needed.
        </p>
        <div className="needs">
          <p>What do you need today?</p>
          <div className="tiles">
            {needs.map((n) => (
              <a key={n.label} href={n.href} className="tile" onClick={n.tab ? () => openTab(n.tab!) : undefined}>
                <span className="ico" style={{ background: n.tint, color: n.ink }}>{n.icon}</span>
                <span className="tl"><b>{n.label}</b><small>{n.sub}</small></span>
                <Arrow />
              </a>
            ))}
          </div>
        </div>
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            const q = input.current?.value.trim() ?? "";
            window.dispatchEvent(new CustomEvent(SEARCH_EVENT, { detail: q }));
          }}
        >
          <div className="box">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="9" cy="9" r="6" />
              <path d="m14 14 4 4" />
            </svg>
            <input ref={input} placeholder={hint} aria-label="Search acts and notes" />
            <kbd>Ctrl K</kbd>
            <button className="go">Search</button>
          </div>
        </form>
      </div>

      <div
        className="stack rv"
        ref={stack}
        onMouseMove={tilt}
        onMouseLeave={() => (sheet.current!.style.transform = "")}
      >
        <div className="sheet s3" />
        <div className="sheet s2" />
        <div className="sheet s1" ref={sheet}>
          <div className="doc-meta">
            <span><b>Case brief</b> · Constitutional Law</span>
            <span>p. 1 / 12</span>
          </div>
          <h3>Kesavananda Bharati v. State of Kerala</h3>
          <div className="cite">(1973) 4 SCC 225 · 13-judge bench</div>
          <div className="blk">
            <h4>Issue</h4>
            <p>Is Parliament&apos;s power to amend the Constitution under Article 368 unlimited?</p>
          </div>
          <div className="blk">
            <h4>Held</h4>
            <p>
              Parliament may amend any provision, but it{" "}
              <span className={`mark ${marks.a ? "on" : ""}`}>cannot alter the basic structure</span> of
              the Constitution.
            </p>
          </div>
          <div className="blk">
            <h4>Ratio</h4>
            <p>
              Judicial review, federalism and secularism form part of an{" "}
              <span className={`mark ${marks.b ? "on" : ""}`}>implied limit on amending power</span>, which
              no majority can cross.
            </p>
          </div>
        </div>
        <svg className={`seal ${marks.seal ? "on" : ""}`} viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="cp" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
          </defs>
          <circle cx="60" cy="60" r="57" fill="none" stroke="#7A1F2B" strokeWidth="1" />
          <circle cx="60" cy="60" r="34" fill="none" stroke="#7A1F2B" strokeWidth=".8" />
          <text fontSize="9.4" letterSpacing="2.3" fill="#7A1F2B" style={{ fontFamily: "var(--mono)" }}>
            <textPath href="#cp">FREE FOR EVERY LLB STUDENT · LAWACE ·</textPath>
          </text>
        </svg>
        <div className={`seal-in ${marks.seal ? "on" : ""}`}>§</div>
        <div className={`margin ${marks.margin ? "on" : ""}`} style={{ right: -18, top: 290, width: 110 }}>
          the heart
          <br />
          of it!
          <svg width="70" height="26" viewBox="0 0 70 26" aria-hidden="true">
            <path d="M68 4C48 22 22 24 4 14m0 0 9-6m-9 6 10 4" fill="none" stroke="#7A1F2B" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
        <div className="sticky" aria-hidden="true">
          You&apos;ve got this!
          <small>— a senior who passed it</small>
        </div>
      </div>
    </section>
  );
}
