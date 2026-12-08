export type NoteType = "brief" | "notes" | "pyq" | "moot" | "act" | "syllabus";

export type Subject = { name: string; color: string; count: number };

export type Note = {
  type: NoteType;
  subject: string;
  title: string;
  summary: string;
  author: string;
  college: string;
  pages: number;
  rating: number;
  readers: number;
};

export const SUBJECTS: Subject[] = [
  { name: "Constitutional Law", color: "#7A1F2B", count: 1840 },
  { name: "Criminal Law · BNS", color: "#23324A", count: 1620 },
  { name: "Criminal Procedure · BNSS", color: "#3B4A2F", count: 980 },
  { name: "Law of Contract", color: "#5B3A22", count: 1410 },
  { name: "Law of Torts", color: "#2E4A4A", count: 1120 },
  { name: "Family Law", color: "#6A4A2A", count: 890 },
  { name: "Evidence · BSA", color: "#3A2A4A", count: 760 },
  { name: "Property Law", color: "#4A3B1E", count: 840 },
  { name: "Jurisprudence", color: "#1F2A24", count: 1210 },
  { name: "Administrative Law", color: "#5A2230", count: 730 },
];

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export const TYPE_LABEL: Record<NoteType, string> = {
  brief: "Case brief",
  notes: "Subject notes",
  pyq: "Past papers",
  moot: "Moot memo",
  act: "Bare act",
  syllabus: "Syllabus",
};

export const NOTES: Note[] = [
  { type: "brief", subject: "Constitutional Law", title: "Kesavananda Bharati v. State of Kerala", summary: "Basic structure, Article 368 and the 13-judge bench, in 12 pages.", author: "Ananya R.", college: "GLC Mumbai", pages: 12, rating: 4.9, readers: 2184 },
  { type: "notes", subject: "Criminal Procedure · BNSS", title: "BNSS, 2023: what changed from the CrPC", summary: "Every renumbered section side by side, with the new timelines.", author: "Rohan D.", college: "ILS Pune", pages: 34, rating: 4.8, readers: 5310 },
  { type: "pyq", subject: "Family Law", title: "Family Law I: solved papers 2018–2025", summary: "Eight years of Sem V papers with model answers.", author: "Meera K.", college: "NLSIU", pages: 58, rating: 4.9, readers: 3902 },
  { type: "notes", subject: "Law of Contract", title: "Contract I: complete unit notes", summary: "Sections 1–75 of the Act, with flowcharts for offer and acceptance.", author: "Ananya R.", college: "GLC Mumbai", pages: 46, rating: 4.7, readers: 4120 },
  { type: "brief", subject: "Law of Torts", title: "Donoghue v. Stevenson", summary: "The neighbour principle and the start of negligence law.", author: "Kabir S.", college: "Symbiosis", pages: 6, rating: 4.8, readers: 1760 },
  { type: "moot", subject: "Constitutional Law", title: "Memorial: right to privacy and Aadhaar", summary: "A winning petitioner memorial with full authorities.", author: "Tara V.", college: "NALSAR", pages: 41, rating: 4.9, readers: 980 },
  { type: "notes", subject: "Evidence · BSA", title: "Bharatiya Sakshya Adhiniyam in one sitting", summary: "The BSA mapped to the old Evidence Act, with case law.", author: "Kabir S.", college: "Symbiosis", pages: 28, rating: 4.6, readers: 2240 },
  { type: "brief", subject: "Criminal Law · BNS", title: "Nanavati v. State of Maharashtra", summary: "Grave and sudden provocation, and the end of jury trials.", author: "Rohan D.", college: "ILS Pune", pages: 9, rating: 4.8, readers: 1310 },
  { type: "pyq", subject: "Jurisprudence", title: "Jurisprudence: solved papers 2016–2025", summary: "Austin, Hart and Kelsen, answered the way examiners like.", author: "Meera K.", college: "NLSIU", pages: 62, rating: 4.7, readers: 2650 },
];

export const CITATIONS: Record<string, { court: string; name: string; gist: string; link: string }> = {
  s10: { court: "Statute", name: "Indian Contract Act, 1872 — Section 10", gist: "What agreements are contracts: free consent, competence, lawful consideration and object.", link: "Read the section →" },
  mohori: { court: "Privy Council · 1903", name: "Mohori Bibee v. Dharmodas Ghose", gist: "A minor’s agreement is void ab initio; no restitution can be ordered against the minor.", link: "Case brief available →" },
  carlill: { court: "Court of Appeal · 1893", name: "Carlill v. Carbolic Smoke Ball Co.", gist: "A general offer can be accepted by performing its conditions; notice of acceptance is waived.", link: "Case brief available →" },
};

export const SEARCH_HINTS = [
  'Search "Bharatiya Nyaya Sanhita"',
  'Search "Hindu Marriage Act"',
  'Search "Company Law"',
  'Search "exam pattern"',
  'Search "Transfer of Property"',
];

export function subjectColor(name: string) {
  return SUBJECTS.find((s) => s.name === name)?.color ?? "#7A1F2B";
}

export const UNIVERSITIES = [
  { id: "mu", name: "Mumbai University", city: "Mumbai" },
  { id: "sppu", name: "Savitribai Phule Pune University", city: "Pune" },
  { id: "kslu", name: "Karnataka State Law University", city: "Hubballi" },
  { id: "du", name: "University of Delhi", city: "Delhi" },
];

export const COURSES = [
  { id: "llb3" as const, name: "LLB (3 years)", sems: 6 },
  { id: "llb5" as const, name: "BA LLB (5 years)", sems: 10 },
  { id: "llm" as const, name: "LLM", sems: 4 },
];

/** Lets other sections ask the library to open a subject. */
export const OPEN_SUBJECT_EVENT = "lawace:open-subject";

/** Lets other sections switch the library to a note type (case briefs, past papers…). */
export const OPEN_TAB_EVENT = "lawace:open-tab";

/** The hero search box sends its query to the library with this event. */
export const SEARCH_EVENT = "lawace:search";
