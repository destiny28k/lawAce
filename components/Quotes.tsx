const REVIEWS = [
  {
    name: "Justin John",
    course: "TY LLB",
    color: "#7A1F2B",
    quote: "I passed Sem V on the BNSS notes. They were the only ones that had already moved on from the CrPC.",
  },
  {
    name: "Habib Ansari",
    course: "TY LLB",
    color: "#2E4A4A",
    quote: "Hover a citation and the whole case is right there. I never lose my place while revising.",
  },
  {
    name: "Sangeeta Yadav",
    course: "TY LLB",
    color: "#B08D57",
    quote: "Solved papers with proper model answers. For the first time I knew what the examiner wanted to read.",
  },
  {
    name: "Rhea Mathew",
    course: "TY LLB",
    color: "#23324A",
    quote: "The case briefs saved my moot prep. Facts, issue and ratio on one page, and every citation actually checks out.",
  },
  {
    name: "Yash Dube",
    course: "TY LLB",
    color: "#3B4A2F",
    quote: "I found my exact semester in three clicks. No more hunting through WhatsApp groups for blurry PDFs.",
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
