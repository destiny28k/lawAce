/** Faint line-art law icons drifting behind the hero. Decorative only. */
const P = {
  scales: "M32 8v48M18 56h28M12 18h40M32 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 18 4 36a8 8 0 0 0 16 0zM52 18l-8 18a8 8 0 0 0 16 0z",
  gavel: "M22 10l16 16M14 18l16 16M18 14l12-6 14 14-6 12zM30 30l20 20a4 4 0 0 1-6 6L24 36M8 56h24",
  book: "M8 12c8-3 16-3 24 2 8-5 16-5 24-2v40c-8-3-16-3-24 2-8-5-16-5-24-2zM32 14v40",
  section: "M40 14c-3-5-14-6-17 0-4 8 18 9 18 19 0 6-6 8-11 8M24 50c3 5 14 6 17 0 4-8-18-9-18-19 0-6 6-8 11-8",
  pillar: "M10 56h44M14 50h36M16 22h32M12 16 32 6l20 10zM20 22v28M28 22v28M36 22v28M44 22v28",
  scroll: "M16 8h32a6 6 0 0 1 0 12h-4v32a6 6 0 0 1-6 6H14a6 6 0 0 1 0-12h4V14a6 6 0 0 1 6-6M24 26h16M24 34h16M24 42h10",
};

const ITEMS: [keyof typeof P, string, string, number, number][] = [
  ["scales", "6%", "14%", 120, -12],
  ["section", "44%", "8%", 70, 10],
  ["book", "2%", "70%", 96, 8],
  ["gavel", "40%", "78%", 84, -18],
  ["pillar", "86%", "6%", 90, 0],
  ["scroll", "92%", "62%", 80, 14],
  ["section", "70%", "88%", 54, -8],
];

export default function HeroBg() {
  return (
    <div className="hero-bg" aria-hidden="true">
      {ITEMS.map(([k, x, y, size, rot], i) => (
        <svg
          key={i}
          viewBox="0 0 64 64"
          style={{ left: x, top: y, width: size, height: size, transform: `rotate(${rot}deg)`, animationDelay: `${-i * 2.3}s` }}
        >
          <path d={P[k]} />
        </svg>
      ))}
    </div>
  );
}
