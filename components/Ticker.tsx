const ITEMS = [
  "Free for every LLB student",
  "Case briefs and solved papers",
  "BNS · BNSS · BSA covered",
  "Mumbai University LLB, semester by semester",
  "No sign-up to start reading",
  "Every note checked by a senior",
];

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="tr">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
