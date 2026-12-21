import Link from "next/link";
import { Mark } from "./Logo";
import { semUrl } from "@/lib/seo";
import { GUIDES } from "@/lib/guides";
import { shortName } from "@/lib/syllabus";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fcta">
          <figure className="fquote">
            <blockquote>&ldquo;The most successful thing you can do in this world is <em>help someone else.</em>&rdquo;</blockquote>
            <figcaption>— Destiny</figcaption>
          </figure>
        </div>
        <div className="fgrid">
          <div className="fintro">
            <p className="def"><b>LawAce</b> is a free study shelf for Mumbai University LLB and BA LLB students: notes, year-wise papers and bare acts, in one place.</p>
            <p className="ffree">Free · No sign-up · Mumbai University LLB &amp; BA LLB</p>
          </div>
          <div>
            <h6>Semesters</h6>
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <Link key={s} href={semUrl(s)}>Sem {s} papers &amp; notes</Link>
            ))}
            <Link href="/mumbai-university-llb">Question papers year-wise</Link>
          </div>
          <div>
            <h6>Important questions</h6>
            {GUIDES.filter((g) => g.paper).map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`}>{shortName(g.paper!)} important questions</Link>
            ))}
            <Link href="/guides">All guides</Link>
          </div>
          <div>
            <h6>New criminal laws</h6>
            <Link href="/notes/the-bharatiya-nyaya-sanhita-2023">BNS bare act</Link>
            <Link href="/notes/the-bharatiya-nagarik-suraksha-sanhita-2023">BNSS bare act</Link>
            <Link href="/notes/the-bharatiya-sakshya-adhiniyam-2023">BSA bare act</Link>
            <Link href="/guides/bns-vs-ipc-section-comparison">BNS vs IPC table</Link>
            <Link href="/guides/bnss-vs-crpc-section-comparison">BNSS vs CrPC table</Link>
            <Link href="/guides/bsa-vs-indian-evidence-act-comparison">BSA vs Evidence Act</Link>
          </div>
          <div>
            <h6>Exam help</h6>
            <Link href="/notes/mumbai-university-llb-syllabus-sem-i-to-x-cbcs">LLB syllabus, Sem 1 to 10</Link>
            <Link href="/notes/llb-examination-pattern-from-2024-25">Exam pattern 2024-25</Link>
            <Link href="/notes/old-and-new-paper-equivalence-2025-26">Old vs new paper names</Link>
          </div>
        </div>
        <div className="fword"><Mark ink="#FBF9F4" accent="#E0A3A9" className="fmark" /><span className="wm">Law<em>Ace</em></span></div>
        <div className="fbot">
          <span>© 2026 LawAce · <Link href="/about">About</Link> · <Link href="/guides">Guides</Link></span>
          <span>Made in India, for Indian law students</span>
        </div>
      </div>
    </footer>
  );
}
