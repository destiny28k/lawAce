import Link from "next/link";
import { ROMAN } from "@/lib/data";
import { papersFor } from "@/lib/syllabus";
import { semUrl } from "@/lib/seo";

/** One tap to a semester page: replaces the old university, course, semester picker. */
export default function SemesterPick() {
  return (
    <section className="wrap sempick" id="start">
      <div className="eyebrow"><b>Mumbai University LLB</b> Pick your semester</div>
      <h2>Which semester are <em>you in?</em></h2>
      <div className="sempick-grid">
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <Link key={s} href={semUrl(s)} className="sem-btn">
            <span className="sn">Sem {s}</span>
            <span className="sr">Semester {ROMAN[s - 1]} · {papersFor("mu", "llb3", s).length} subjects</span>
            <span className="sb">BA LLB Sem {s + 4}</span>
          </Link>
        ))}
      </div>
      <p className="sem-note">
        3-year LLB students pick their own semester. In the 5-year BA LLB, Sem 5 to Sem 10 use the same papers as Sem 1 to Sem 6.
      </p>
    </section>
  );
}
