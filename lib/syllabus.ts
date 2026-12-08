/**
 * Real semester-wise subjects, per university and course.
 *
 * Mumbai University: "Revised Syllabus for LL.B. (3 years) Sem I to VI and LL.B. (5 yrs)
 * Five Years Integrated Course Sem I to X (CBCS)", AC 06/04/2023, Item 8.5 (R),
 * in effect from the academic year 2022-23, with the papers replaced for the new criminal laws
 * (Circular AAMS_UGS/ICC/2024-25/69, Academic Council 12 July 2024, item 8.10 (N)).
 *
 * `shelf` links a paper to a subject on the library shelf, so "Open" can filter to it.
 */

/** `same`: the LLB (3 years) paper this one shares its notes with, when it's worded differently. */
export type Paper = { name: string; shelf?: string; elective?: boolean; same?: string };
export type CourseId = "llb3" | "llb5" | "llm";

export const SYLLABUS_SOURCE: Record<string, string> = {
  mu: "University of Mumbai revised CBCS syllabus (2022-23), updated in July 2024 for the BNS, BNSS and BSA",
};

const MU_LLB3: Paper[][] = [
  [
    { name: "Labour Law and Industrial Relations I" },
    { name: "Law of Torts, Motor Accident Claims and Consumer Protection", shelf: "Law of Torts" },
    { name: "Law of Contract and Specific Relief", shelf: "Law of Contract" },
    { name: "Legal Language" },
  ],
  [
    { name: "Bharatiya Nyaya Sanhita, 2023", shelf: "Criminal Law · BNS" },
    { name: "Constitutional Law I", shelf: "Constitutional Law" },
    { name: "Family Law I", shelf: "Family Law" },
    { name: "Environmental Law" },
  ],
  [
    { name: "Administrative Law", shelf: "Administrative Law" },
    { name: "Transfer of Property", shelf: "Property Law" },
    { name: "Family Law II", shelf: "Family Law" },
    { name: "Company Law" },
  ],
  [
    { name: "Jurisprudence / Legal Theory", shelf: "Jurisprudence" },
    { name: "Contract II", shelf: "Law of Contract" },
    { name: "Constitutional Law II", shelf: "Constitutional Law" },
    { name: "Human Rights Law", elective: true },
    { name: "Criminology and Penology", elective: true },
    { name: "Bankruptcy Laws", elective: true },
  ],
  [
    { name: "Civil Procedure Code, 1908 and Limitation Act, 1963" },
    { name: "Bharatiya Nagarik Suraksha Sanhita, 2023, Juvenile Justice Act, 2015 and POCSO Act, 2012", shelf: "Criminal Procedure · BNSS" },
    { name: "Labour Law and Industrial Relations II" },
    { name: "Public International Law" },
  ],
  [
    { name: "Bharatiya Sakshya Adhiniyam, 2023", shelf: "Evidence · BSA" },
    { name: "Law of Taxation" },
    { name: "Intellectual Property Laws", elective: true },
    { name: "Law of Banking and Negotiable Instruments", elective: true },
    { name: "Law and Medicine", elective: true },
    { name: "Law Relating to Women and Children", elective: true },
    { name: "Law of Insurance", elective: true },
    { name: "Conflict of Laws", elective: true },
  ],
];

/** BA LLB: Sem I–IV are the foundation years; Sem V–X share the LLB (3 years) papers. */
const MU_LLB5: Paper[][] = [
  [{ name: "English I" }, { name: "Logic I" }, { name: "Economics" }],
  [{ name: "History" }, { name: "Legal Language and Writing" }, { name: "Political Science I" }],
  [
    { name: "Sociology" },
    { name: "Political Science II: Foundations of Political Obligation" },
    { name: "History of Courts" },
    { name: "English II" },
  ],
  [{ name: "Logic II" }, { name: "Political Science III: International Relations" }],
  ...MU_LLB3.map((sem, i) =>
    sem.map((p) =>
      // BA LLB Sem IX and X papers are worded slightly differently from LLB Sem V and VI.
      i === 4 && p.shelf === "Criminal Procedure · BNSS"
        ? { ...p, name: "Bharatiya Nagarik Suraksha Sanhita, 2023 and Juvenile Justice Act, 2015", same: p.name }
        : i === 5 && p.shelf === "Evidence · BSA"
          ? { ...p, name: "Bharatiya Sakshya Adhiniyam, 2023 (including Forensic Evidence)", same: p.name }
          : p,
    ),
  ),
];

const DATA: Record<string, Partial<Record<CourseId, Paper[][]>>> = {
  mu: { llb3: MU_LLB3, llb5: MU_LLB5 },
};

/** True when we have the real syllabus for this university (and course, if given). */
export function hasSyllabus(uni: string, course?: CourseId) {
  const u = DATA[uni];
  return !!u && (course ? !!u[course] : true);
}

export function papersFor(uni: string, course: CourseId, sem: number): Paper[] {
  return DATA[uni]?.[course]?.[sem - 1] ?? [];
}
