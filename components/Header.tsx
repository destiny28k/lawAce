"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Arrow from "./Arrow";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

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

  return (
    <header className={`${scrolled ? "scr" : ""} ${hidden ? "hide" : ""}`}>
      <div className="wrap in">
        <Logo />
        <nav className="main">
          <Link href="/#shelf">Subjects</Link>
          <Link href="/#library">Library</Link>
          <Link href="/mumbai-university-llb">Semesters</Link>
          <Link href="/guides">Guides</Link>
        </nav>
        <div className="hact">
          <Link href="/#start" className="btn dark">
            Find my notes <Arrow />
          </Link>
        </div>
      </div>
    </header>
  );
}
