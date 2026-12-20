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
/** `aka`: the short names students type into Google, most common first (e.g. "Labour Law 2"). */
export type Paper = { name: string; shelf?: string; elective?: boolean; same?: string; aka?: string[] };
export type CourseId = "llb3" | "llb5" | "llm";

export const SYLLABUS_SOURCE: Record<string, string> = {
  mu: "University of Mumbai revised CBCS syllabus (2022-23), updated in July 2024 for the BNS, BNSS and BSA",
};

const MU_LLB3: Paper[][] = [
  [
    { name: "Labour Law and Industrial Relations I", aka: ["Labour Law 1", "Labour Law I", "LLIR 1", "Industrial Relations Code"] },
    { name: "Law of Torts, Motor Accident Claims and Consumer Protection", shelf: "Law of Torts", aka: ["Torts", "Law of Torts", "Consumer Protection Act", "MV Act"] },
    { name: "Law of Contract and Specific Relief", shelf: "Law of Contract", aka: ["Contract 1", "Contract I", "Indian Contract Act", "Specific Relief Act"] },
    { name: "Legal Language", aka: ["Legal Language", "Legal Writing"] },
  ],
  [
    { name: "Bharatiya Nyaya Sanhita, 2023", shelf: "Criminal Law · BNS", aka: ["BNS", "IPC", "Criminal Law", "Law of Crimes"] },
    { name: "Constitutional Law I", shelf: "Constitutional Law", aka: ["Constitution 1", "Constitutional Law 1", "Con Law 1"] },
    { name: "Family Law I", shelf: "Family Law", aka: ["Family Law 1", "Muslim Law", "Parsi and Christian Law"] },
    { name: "Environmental Law", aka: ["Environment Law", "Environmental Laws", "EPA 1986"] },
  ],
  [
    { name: "Administrative Law", shelf: "Administrative Law", aka: ["Admin Law", "Administrative Law"] },
    { name: "Transfer of Property", shelf: "Property Law", aka: ["TPA", "Transfer of Property Act", "Property Law", "Easement Act"] },
    { name: "Family Law II", shelf: "Family Law", aka: ["Family Law 2", "Hindu Law", "Hindu Succession Act"] },
    { name: "Company Law", aka: ["Company Law", "Companies Act 2013"] },
  ],
  [
    { name: "Jurisprudence / Legal Theory", shelf: "Jurisprudence", aka: ["Jurisprudence", "Legal Theory"] },
    { name: "Contract II", shelf: "Law of Contract", aka: ["Contract 2", "Sale of Goods Act", "Partnership Act"] },
    { name: "Constitutional Law II", shelf: "Constitutional Law", aka: ["Constitution 2", "Constitutional Law 2", "Con Law 2"] },
    { name: "Human Rights Law", elective: true, aka: ["Human Rights", "Human Rights Law"] },
    { name: "Criminology and Penology", elective: true, aka: ["Criminology", "Penology"] },
    { name: "Bankruptcy Laws", elective: true, aka: ["Bankruptcy Law", "IBC", "Insolvency and Bankruptcy Code"] },
  ],
  [
    { name: "Civil Procedure Code, 1908 and Limitation Act, 1963", aka: ["CPC", "Civil Procedure Code", "Limitation Act"] },
    { name: "Bharatiya Nagarik Suraksha Sanhita, 2023, Juvenile Justice Act, 2015 and POCSO Act, 2012", shelf: "Criminal Procedure · BNSS", aka: ["BNSS", "CrPC", "Criminal Procedure", "JJ Act and POCSO"] },
    { name: "Labour Law and Industrial Relations II", aka: ["Labour Law 2", "Labour Law II", "LLIR 2", "Social Security Code"] },
    { name: "Public International Law", aka: ["PIL", "International Law", "Public International Law"] },
  ],
  [
    { name: "Bharatiya Sakshya Adhiniyam, 2023", shelf: "Evidence · BSA", aka: ["BSA", "Evidence Act", "Law of Evidence", "Evidence"] },
    { name: "Law of Taxation", aka: ["Taxation", "Tax Law", "Income Tax and GST"] },
    { name: "Intellectual Property Laws", elective: true, aka: ["IPR", "IP Law", "Intellectual Property Rights"] },
    { name: "Law of Banking and Negotiable Instruments", elective: true, aka: ["Banking Law", "NI Act", "Negotiable Instruments Act"] },
    { name: "Law and Medicine", elective: true, aka: ["Law and Medicine", "Medical Law"] },
    { name: "Law Relating to Women and Children", elective: true, aka: ["Women and Children", "Women and Child Law"] },
    { name: "Law of Insurance", elective: true, aka: ["Insurance Law", "Insurance"] },
    { name: "Conflict of Laws", elective: true, aka: ["Conflict of Laws", "Private International Law"] },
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

/** Every LLB (3 years) paper by its exact name, for looking up the short names. */
const BY_NAME = new Map(Object.values(DATA).flatMap((u) => Object.values(u).flat(2)).map((p) => [p.name, p]));

/** The short names students search for a paper (e.g. "Labour Law 2"); empty if none. */
export const akaFor = (paper: string) => BY_NAME.get(paper)?.aka ?? [];

/** The name students use most for a paper, e.g. "Labour Law 2" for Labour Law and Industrial Relations II. */
export const shortName = (paper: string) => akaFor(paper)[0] ?? paper;
