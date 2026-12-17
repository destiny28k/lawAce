import { ROMAN } from "@/lib/data";

export type ShelfNote = { slug: string; title: string; paper: string; semester: number; pages: number | null };

/** Cover colours match the subject shelf: oxblood, navy, olive, then gold. */
const COVERS = ["#7A1F2B", "#23324A", "#3B4A2F", "#8A6416"];

/** The site's own subject notes, shown as book covers right under the hero. */
export default function NotesShelf({ notes }: { notes: ShelfNote[] }) {
  if (notes.length === 0) return null;
  return (
    <section className="wrap nshelf" id="notes">
      <div className="nshelf-head">
        <div>
          <div className="eyebrow"><b>New</b> Notes by Shahbaz</div>
          <h2>Your paper, <em>written up.</em></h2>
        </div>
        <p>Exam-ready notes, written unit by unit from the Mumbai University syllabus. Free to read and download.</p>
      </div>
      <div className="covers">
        {notes.map((n, i) => {
          const [name, rest] = n.title.split(":");
          return (
            <a key={n.slug} href={`/notes/${n.slug}`} className="cover" style={{ background: COVERS[i % COVERS.length] }}>
              <span className="k">{n.semester ? `Sem ${ROMAN[n.semester - 1]} · LLB` : "LLB"}</span>
              <span className="t">{name.trim()}</span>
              {rest && <span className="s">{rest.trim()}</span>}
              <span className="f">
                <span>{n.pages ? `${n.pages} pages` : "PDF"}</span>
                <span className="go" style={{ color: COVERS[i % COVERS.length] }}>
                  Read free
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
