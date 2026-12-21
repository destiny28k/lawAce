"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Arrow from "./Arrow";
import Logo from "./Logo";
import { WaIcon, WhatsAppGroup } from "./WhatsAppShare";
import { semUrl } from "@/lib/seo";

const NAV: [string, string][] = [
  ["/mumbai-university-llb", "Semesters"],
  ["/#shelf", "Notes"],
  ["/#library", "Library"],
  ["/guides", "Guides"],
];

const MENU = [
  { href: "/mumbai-university-llb", label: "Semesters", sub: "Sem 1 to 6, papers year-wise" },
  { href: "/#shelf", label: "Notes", sub: "Written unit by unit" },
  { href: "/#library", label: "Library", sub: "Papers, bare acts, syllabus" },
  { href: "/guides", label: "Guides", sub: "Important questions, BNS vs IPC" },
  { href: "/about", label: "About", sub: "Who makes LawAce" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const last = useRef(0);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > last.current && y > 500);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
    <header className={`${scrolled && !open ? "scr" : ""} ${hidden && !open ? "hide" : ""} ${open ? "open" : ""}`}>
      <div className="wrap in">
        <Logo />
        <nav className="main" aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className={path === href ? "on" : ""}>
              <span className="roll" data-t={label}><span>{label}</span></span>
            </Link>
          ))}
        </nav>
        <div className="hact">
          <a href={WhatsAppGroup} className="btn wa wa-join" target="_blank" rel="noopener" aria-label="Join the LawAce WhatsApp group">
            <WaIcon />
            <span>Join group</span>
          </a>
          <Link href="/#start" className="btn dark">
            Find my notes <i className="arr"><Arrow /></i>
          </Link>
          <button
            className={`burger ${open ? "x" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mmenu"
            onClick={() => setOpen((o) => !o)}
          >
            <i /><i />
          </button>
        </div>
      </div>
    </header>
    <div id="mmenu" className={`mmenu ${open ? "on" : ""}`} aria-hidden={!open} inert={!open}>
      <div className="mm-in">
        <span className="mm-eye">Menu · Mumbai University LLB</span>
        <nav className="mm-links">
          {MENU.map((m, i) => (
            <Link key={m.href} href={m.href} onClick={close} style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}>
              <small>0{i + 1}</small>
              <span>{m.label}</span>
              <em>{m.sub}</em>
            </Link>
          ))}
        </nav>
        <div className="mm-sems" style={{ transitionDelay: open ? "460ms" : "0ms" }}>
          <span className="mm-eye">Jump to your semester</span>
          <div>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Link key={n} href={semUrl(n)} onClick={close}>Sem {n}</Link>
            ))}
          </div>
        </div>
        <a className="mm-wa" href={WhatsAppGroup} target="_blank" rel="noopener" style={{ transitionDelay: open ? "540ms" : "0ms" }}>
          <span className="mm-wa-ico"><WaIcon /></span>
          <span className="mm-wa-tx"><b>Join WhatsApp group</b><small>New papers &amp; notes, first</small></span>
          <span className="mm-wa-go"><Arrow /></span>
        </a>
      </div>
    </div>
    </>
  );
}
