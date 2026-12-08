import Link from "next/link";
type MarkProps = {
  /** Colour of the A. */
  ink?: string;
  /** Colour of the scales. */
  accent?: string;
  className?: string;
};

/** The LawAce mark: the A of "Ace" doubling as the scales of justice. */
export function Mark({ ink = "currentColor", accent = "var(--ox)", className }: MarkProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M24 90 50 12 76 90" stroke={ink} strokeWidth="10" />
      <path d="M10 52H90" stroke={accent} strokeWidth="7" />
      <path d="M14 52 6 72M14 52l8 20M86 52l-8 20M86 52l8 20" stroke={accent} strokeWidth="3.5" />
      <path d="M3 72q11 10 22 0M75 72q11 10 22 0" stroke={accent} strokeWidth="5.5" />
    </svg>
  );
}

/** Mark plus wordmark, for the header. */
export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="LawAce home">
      <Mark />
      <span className="wm">Law<em>Ace</em></span>
    </Link>
  );
}
