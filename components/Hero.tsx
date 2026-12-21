"use client";

import { useEffect, useRef, useState } from "react";
import { OPEN_TAB_EVENT, type NoteType } from "@/lib/data";
import Arrow from "./Arrow";
import HeroBg from "./HeroBg";


const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

type Need = { label: string; sub: string; href: string; tab?: NoteType; tint: string; ink: string; icon: React.ReactNode };

/** Tiles for a note type only show once that type has something published. */
const NEEDS: Need[] = [
  { label: "My semester", sub: "Sem 1 to 6, one tap", href: "#start", tint: "#F3E3E0", ink: "#7A1F2B", icon: icon("M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h6") },
  { label: "Question papers", sub: "Year-wise, 2023 to 2026", href: "#library", tab: "pyq", tint: "#E6ECDF", ink: "#3B4A2F", icon: icon("M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6") },
  { label: "Important questions", sub: "What repeats in exams", href: "/guides", tint: "#FBF0D2", ink: "#8A6416", icon: icon("M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z") },
  { label: "Notes", sub: "Unit by unit, free PDF", href: "#shelf", tab: "notes", tint: "#E3E8F0", ink: "#23324A", icon: icon("M4 19.5V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2.5zM20 17v4H6a2 2 0 0 1-2-1.5M9 7h7M9 11h5") },
  { label: "Bare acts", sub: "Every act on your syllabus", href: "#library", tab: "act", tint: "#E3E8F0", ink: "#23324A", icon: icon("M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z") },
];

function openTab(tab: NoteType) {
  window.dispatchEvent(new CustomEvent(OPEN_TAB_EVENT, { detail: tab }));
}

export default function Hero({ have }: { have: NoteType[] }) {
  const needs = NEEDS.filter((n) => !n.tab || have.includes(n.tab)).slice(0, 4);
  const hero = useRef<HTMLElement>(null);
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
    return () => ts.forEach(clearTimeout);
  }, []);

  /** Soft spotlight that follows the cursor across the hero. */
  const spot = (e: React.MouseEvent) => {
    const r = hero.current!.getBoundingClientRect();
    hero.current!.style.setProperty("--mx", `${e.clientX}px`);
    hero.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const tilt = (e: React.MouseEvent) => {
    const r = stack.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    sheet.current!.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  return (
    <section className="wrap hero" ref={hero} onMouseMove={spot}>
      <HeroBg />
      <div>
        <h1>
          <span className="ln"><span>Law is tough.</span></span>
          <span className="ln"><span>Your notes <em className="scrawl">aren&apos;t.<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 16C60 6 120 4 180 9s90 7 114 1" /></svg></em></span></span>
        </h1>
        <p className="lede">
          Exams coming? <b>Breathe.</b> Every Mumbai University LLB paper is here, sorted by semester: notes, past
          papers year-wise, and the questions that keep repeating. Free, from a senior who&apos;s been there.
        </p>
        <ul className="trust">
          <li>Free forever</li>
          <li>No sign-up</li>
          <li>Dec 2025 papers added</li>
        </ul>
        <nav className="index" aria-label="Start here">
          {needs.map((n, i) => (
            <a key={n.label} href={n.href} onClick={n.tab && n.href === "#library" ? () => openTab(n.tab!) : undefined} style={{ animationDelay: `${0.5 + i * 0.08}s` }}>
              <small>0{i + 1}</small>
              <b>{n.label}</b>
              <span>{n.sub}</span>
              <Arrow />
            </a>
          ))}
        </nav>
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
