const ITEMS = [
  "Free for every LLB student",
  "Last 3 years of past papers",
  "Bare acts for every paper",
  "BNS · BNSS · BSA covered",
  "Mumbai University LLB, semester by semester",
  "No sign-up to start reading",
  "Official MU syllabus and exam rules",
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
