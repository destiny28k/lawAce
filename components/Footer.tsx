import Link from "next/link";
import Arrow from "./Arrow";
import { Mark } from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fcta">
          <h2>Your next exam,<br /><em>sorted.</em></h2>
          <Link href="/#library" className="btn dark">Open the library <Arrow /></Link>
        </div>
        <div className="fgrid">
          <div>
            <p className="def"><b>ace</b> (v.): to pass with full marks. Bring the notes; we&apos;ll bring the rest.</p>
          </div>
          <div><h6>Library</h6><Link href="/#start">Find my semester</Link><Link href="/#library">Bare acts</Link><Link href="/#library">Syllabus</Link></div>
          <div><h6>New criminal laws</h6><Link href="/notes/the-bharatiya-nyaya-sanhita-2023">Bharatiya Nyaya Sanhita</Link><Link href="/notes/the-bharatiya-nagarik-suraksha-sanhita-2023">Bharatiya Nagarik Suraksha Sanhita</Link><Link href="/notes/the-bharatiya-sakshya-adhiniyam-2023">Bharatiya Sakshya Adhiniyam</Link></div>
          <div><h6>Exam rules</h6><Link href="/notes/mumbai-university-llb-syllabus-sem-i-to-x-cbcs">LLB syllabus, Sem I–X</Link><Link href="/notes/llb-examination-pattern-from-2024-25">Exam pattern 2024-25</Link><Link href="/notes/old-and-new-paper-equivalence-2025-26">Old and new papers</Link></div>
        </div>
        <div className="fword"><Mark ink="#FBF9F4" accent="#E0A3A9" className="fmark" /><span className="wm">Law<em>Ace</em></span></div>
        <div className="fbot">
          <span>© 2026 LawAce</span>
          <span>Made in India, for Indian law students</span>
        </div>
      </div>
    </footer>
  );
}
