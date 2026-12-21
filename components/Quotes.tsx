const REVIEWS = [
  {
    name: "Justin John",
    course: "TY LLB",
    color: "#7A1F2B",
    quote: "The BNSS notes were already on the new law. Most material I found online was still on the CrPC.",
  },
  {
    name: "Habib Ansari",
    course: "TY LLB",
    color: "#2E4A4A",
    quote: "All three years of the CPC paper in one place, year by year. I could see which questions keep coming back.",
  },
  {
    name: "Sangeeta Yadav",
    course: "TY LLB",
    color: "#B08D57",
    quote: "The important questions page told me exactly what to revise first for Labour Law 2. Saved me a lot of time before the exam.",
  },
  {
    name: "Rhea Mathew",
    course: "TY LLB",
    color: "#23324A",
    quote: "The BNS vs IPC section table is a lifesaver. Old section on one side, new section on the other.",
  },
  {
    name: "Yash Dube",
    course: "TY LLB",
    color: "#3B4A2F",
    quote: "I tap my semester and everything is there: papers, notes, bare acts. No more hunting through WhatsApp groups for blurry PDFs.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");

export default function Quotes() {
  return (
    <section className="wrap tst" id="reviews">
      <div className="tst-head">
        <div>
          <div className="eyebrow"><b>§</b> From students</div>
          <h2>Students who <em>aced it.</em></h2>
        </div>
      </div>

      <div className="tst-grid rv">
        {REVIEWS.map((r) => (
          <figure className="tst-card" key={r.name}>
            <span className="stars" aria-label="5 out of 5">★★★★★</span>
            <blockquote>{r.quote}</blockquote>
            <figcaption>
              <i style={{ background: r.color }}>{initials(r.name)}</i>
              <span>
                <b>{r.name}</b>
                <small>{r.course}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
