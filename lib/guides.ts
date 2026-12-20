/**
 * Long-form guides that answer what students and the public search for about the
 * new criminal laws. Section numbers are checked against the bare acts on LawAce.
 */
export type Guide = {
  slug: string;
  paper?: string; // syllabus paper this exam-prep guide covers; linked from its paper and semester pages
  title: string; // <title>, keep under ~60 chars before the brand
  description: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  updated: string; // ISO date
  sections: { h2: string; body: string[]; table?: { head: string[]; rows: string[][] } }[];
  faqs: { q: string; a: string }[];
  links: { label: string; href: string }[];
};

const CHECK =
  "Always check the section in the bare act before you quote it in an exam answer or a court document: a few old sections were split or merged, so one old number can map to a sub-section of the new one.";

export const GUIDES: Guide[] = [
  {
    slug: "bns-vs-ipc-section-comparison",
    title: "BNS vs IPC: Section-wise Comparison Table (2024)",
    description:
      "IPC to BNS converter table: murder 302 → 103, cheating 420 → 318, rape 376 → 64, 498A → 85 and more. What changed in the Bharatiya Nyaya Sanhita, with the new and removed offences.",
    h1: "BNS vs IPC: the section-by-section comparison",
    eyebrow: "New criminal laws · Bharatiya Nyaya Sanhita",
    updated: "2026-12-17",
    intro: [
      "The Bharatiya Nyaya Sanhita, 2023 (BNS) replaced the Indian Penal Code, 1860 (IPC) on 1 July 2024. Offences committed on or after that date are charged under the BNS; offences committed before it are still tried under the IPC.",
      "The BNS has 358 sections against the IPC's 511, mostly because related offences were grouped together. Below is the quick lookup for the sections students and lawyers search for most, followed by what is new and what was dropped.",
    ],
    sections: [
      {
        h2: "IPC to BNS section table",
        body: [CHECK],
        table: {
          head: ["Offence", "IPC section", "BNS section"],
          rows: [
            ["Acts done with common intention", "34", "3(5)"],
            ["Criminal conspiracy (punishment)", "120B", "61(2)"],
            ["Sedition / acts endangering sovereignty", "124A", "152"],
            ["Culpable homicide", "299", "100"],
            ["Murder", "300", "101"],
            ["Punishment for murder", "302", "103(1)"],
            ["Culpable homicide not amounting to murder (punishment)", "304", "105"],
            ["Death by negligence", "304A", "106"],
            ["Dowry death", "304B", "80"],
            ["Abetment of suicide", "306", "108"],
            ["Attempt to murder", "307", "109"],
            ["Voluntarily causing hurt", "323", "115(2)"],
            ["Assault to outrage a woman's modesty", "354", "74"],
            ["Kidnapping (punishment)", "363", "137(2)"],
            ["Rape (definition / punishment)", "375 / 376", "63 / 64"],
            ["Theft", "378 / 379", "303"],
            ["Extortion", "383 / 384", "308"],
            ["Robbery", "390 / 392", "309"],
            ["Dacoity", "391 / 395", "310"],
            ["Criminal breach of trust", "405 / 406", "316"],
            ["Cheating and dishonestly inducing delivery of property", "420", "318(4)"],
            ["Cruelty by husband or relatives", "498A", "85 and 86"],
            ["Defamation", "499 / 500", "356"],
            ["Criminal intimidation", "503 / 506", "351"],
            ["Word or gesture insulting a woman's modesty", "509", "79"],
            ["Attempt to commit offences", "511", "62"],
          ],
        },
      },
      {
        h2: "New offences added by the BNS",
        body: [
          "Organised crime (Section 111) and petty organised crime (Section 112), which earlier were covered only by state laws such as MCOCA.",
          "Terrorist act (Section 113), brought into the general criminal law for the first time.",
          "Murder by a group of five or more on grounds such as race, caste, sex or religion, commonly called mob lynching (Section 103(2)).",
          "Snatching (Section 304) as a separate offence from theft.",
          "Sexual intercourse by deceitful means, including a false promise of marriage (Section 69).",
          "Community service as a punishment for some petty offences (Section 4(f)).",
        ],
      },
      {
        h2: "What the BNS dropped",
        body: [
          "Sedition under Section 124A IPC is gone by name; Section 152 BNS instead punishes acts endangering the sovereignty, unity and integrity of India.",
          "Section 377 IPC (unnatural offences) has no equivalent for adults, and adultery (Section 497 IPC), already struck down in Joseph Shine v. Union of India (2018), is not in the BNS.",
          "Attempt to commit suicide (Section 309 IPC) is replaced by Section 226 BNS, which punishes an attempt to commit suicide only when it is made to compel or restrain a public servant.",
        ],
      },
      {
        h2: "How to study the BNS for your LLB exam",
        body: [
          "Learn the new section numbers, but keep the IPC numbers next to them: most case law you will cite was decided under the IPC, and examiners accept both when you show the mapping.",
          "In Mumbai University, the BNS is a Semester II paper of LLB (3 years). Our semester page lists the bare act and past papers for it.",
        ],
      },
    ],
    faqs: [
      { q: "What is IPC 302 in BNS?", a: "Punishment for murder, Section 302 IPC, is Section 103(1) of the Bharatiya Nyaya Sanhita. The definition of murder (Section 300 IPC) is Section 101 BNS." },
      { q: "What is IPC 420 in BNS?", a: "Cheating and dishonestly inducing delivery of property, Section 420 IPC, is Section 318(4) of the BNS." },
      { q: "What is 498A in BNS?", a: "Cruelty by the husband or his relatives, Section 498A IPC, is Sections 85 and 86 of the BNS: Section 85 is the offence and Section 86 defines cruelty." },
      { q: "When did the BNS come into force?", a: "On 1 July 2024. Offences committed before that date are still tried under the IPC." },
      { q: "How many sections are there in the BNS?", a: "358 sections in 20 chapters, compared with 511 sections in the IPC." },
      { q: "Is sedition removed in the BNS?", a: "The word sedition and Section 124A are gone. Section 152 BNS punishes acts endangering the sovereignty, unity and integrity of India." },
    ],
    links: [
      { label: "Read the Bharatiya Nyaya Sanhita, 2023 (bare act)", href: "/notes/the-bharatiya-nyaya-sanhita-2023" },
      { label: "BNSS vs CrPC comparison", href: "/guides/bnss-vs-crpc-section-comparison" },
      { label: "BSA vs Evidence Act comparison", href: "/guides/bsa-vs-indian-evidence-act-comparison" },
      { label: "Mumbai University LLB Semester II", href: "/mumbai-university-llb/semester-2" },
    ],
  },
  {
    slug: "bnss-vs-crpc-section-comparison",
    title: "BNSS vs CrPC: Section-wise Comparison Table (2024)",
    description:
      "CrPC to BNSS converter: FIR 154 → 173, bail 437/439 → 480/483, anticipatory bail 438 → 482, 482 → 528, maintenance 125 → 144. Key changes in the Bharatiya Nagarik Suraksha Sanhita.",
    h1: "BNSS vs CrPC: the section-by-section comparison",
    eyebrow: "New criminal laws · Bharatiya Nagarik Suraksha Sanhita",
    updated: "2026-12-17",
    intro: [
      "The Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) replaced the Code of Criminal Procedure, 1973 (CrPC) on 1 July 2024. It keeps the structure of the CrPC but renumbers almost every section, and adds timelines and electronic procedures.",
      "The BNSS has 531 sections, against 484 in the CrPC. Here are the sections you will meet most in practice and in exams.",
    ],
    sections: [
      {
        h2: "CrPC to BNSS section table",
        body: [CHECK],
        table: {
          head: ["Provision", "CrPC section", "BNSS section"],
          rows: [
            ["Arrest without warrant", "41", "35"],
            ["Notice of appearance before police", "41A", "35(3)"],
            ["Maintenance of wife, children and parents", "125", "144"],
            ["Order in urgent cases of nuisance or apprehended danger", "144", "163"],
            ["FIR (information in cognizable cases)", "154", "173"],
            ["Magistrate ordering investigation", "156(3)", "175(3)"],
            ["Examination of witnesses by police", "161", "180"],
            ["Recording of confessions and statements", "164", "183"],
            ["Remand when investigation is not complete in 24 hours", "167", "187"],
            ["Police report (charge sheet)", "173", "193"],
            ["Cognizance by Magistrate", "190", "210"],
            ["Examination of complainant", "200", "223"],
            ["Power to examine the accused", "313", "351"],
            ["Compounding of offences", "320", "359"],
            ["Maximum period of undertrial detention", "436A", "479"],
            ["Bail in non-bailable offences", "437", "480"],
            ["Anticipatory bail", "438", "482"],
            ["Special powers of High Court or Sessions Court on bail", "439", "483"],
            ["Inherent powers of the High Court", "482", "528"],
          ],
        },
      },
      {
        h2: "Key changes in the BNSS",
        body: [
          "Zero FIR and e-FIR: information can be given at any police station regardless of jurisdiction, and electronically, under Section 173.",
          "Police custody of up to 15 days can now be taken in parts during the first 40 or 60 days of detention, instead of only the first 15 days (Section 187).",
          "A forensic team must visit the crime scene for offences punishable with seven years or more (Section 176(3)).",
          "Trials, hearings and summons can be held or served electronically, and trial in absentia of proclaimed offenders is allowed (Section 356).",
          "Fixed timelines, for example for framing charges and pronouncing judgment after arguments end.",
        ],
      },
      {
        h2: "Studying the BNSS for Mumbai University LLB",
        body: [
          "The BNSS is studied together with the Juvenile Justice Act, 2015 and the POCSO Act, 2012 in LLB (3 years) Semester V. Our free BNSS notes for that paper cover the whole syllabus.",
        ],
      },
    ],
    faqs: [
      { q: "What is CrPC 154 in BNSS?", a: "The FIR provision, Section 154 CrPC, is Section 173 of the BNSS, which also allows zero FIR and e-FIR." },
      { q: "What is Section 482 CrPC in BNSS?", a: "The inherent powers of the High Court under Section 482 CrPC are now in Section 528 BNSS." },
      { q: "What is anticipatory bail in BNSS?", a: "Anticipatory bail, Section 438 CrPC, is Section 482 BNSS. Regular bail in non-bailable cases (Section 437 CrPC) is Section 480, and Section 439 CrPC is Section 483." },
      { q: "What is CrPC 125 in BNSS?", a: "Maintenance of wife, children and parents, Section 125 CrPC, is Section 144 of the BNSS." },
      { q: "How many sections are there in the BNSS?", a: "531 sections, compared with 484 in the CrPC." },
    ],
    links: [
      { label: "Free BNSS, JJ Act and POCSO notes (Sem V)", href: "/notes/bnss-jj-act-and-pocso-sem-v-notes" },
      { label: "Read the Bharatiya Nagarik Suraksha Sanhita, 2023 (bare act)", href: "/notes/the-bharatiya-nagarik-suraksha-sanhita-2023" },
      { label: "BNS vs IPC comparison", href: "/guides/bns-vs-ipc-section-comparison" },
      { label: "Mumbai University LLB Semester V", href: "/mumbai-university-llb/semester-5" },
    ],
  },
  {
    slug: "bsa-vs-indian-evidence-act-comparison",
    title: "BSA vs Indian Evidence Act: Section Comparison (2024)",
    description:
      "Evidence Act to BSA converter: 65B → 63, dying declaration 32 → 26, confessions 24–27 → 22–23, expert opinion 45 → 39, 113B → 118. What changed in the Bharatiya Sakshya Adhiniyam.",
    h1: "BSA vs Indian Evidence Act: what changed",
    eyebrow: "New criminal laws · Bharatiya Sakshya Adhiniyam",
    updated: "2026-12-17",
    intro: [
      "The Bharatiya Sakshya Adhiniyam, 2023 (BSA) replaced the Indian Evidence Act, 1872 on 1 July 2024. It is the closest to its predecessor of the three new criminal laws: most of the text is the same, with new numbering and a bigger place for electronic evidence.",
      "The BSA has 170 sections, against 167 in the Evidence Act.",
    ],
    sections: [
      {
        h2: "Evidence Act to BSA section table",
        body: [CHECK],
        table: {
          head: ["Provision", "Evidence Act", "BSA"],
          rows: [
            ["Definitions", "3", "2"],
            ["Confession caused by inducement, threat or promise", "24", "22"],
            ["Confession to police; in police custody", "25 / 26", "23(1) / 23(2)"],
            ["Discovery of facts from information given by the accused", "27", "Proviso to 23(2)"],
            ["Dying declaration and other statements of persons who cannot be called", "32", "26"],
            ["Opinion of experts", "45", "39"],
            ["Admissibility of electronic records (certificate)", "65B", "63"],
            ["Burden of proof", "101", "104"],
            ["Presumption as to abetment of suicide by a married woman", "113A", "117"],
            ["Presumption as to dowry death", "113B", "118"],
            ["Court may presume existence of certain facts", "114", "119"],
            ["Who may testify", "118", "124"],
          ],
        },
      },
      {
        h2: "Key changes in the BSA",
        body: [
          "Electronic and digital records are treated as documents and can be primary evidence, and the certificate for electronic records (Section 63) now follows a prescribed format in the Schedule.",
          "Oral evidence can be given electronically, so witnesses can depose by video.",
          "Secondary evidence now expressly includes oral and written admissions and the evidence of a person who has examined documents too voluminous to produce in court.",
        ],
      },
      {
        h2: "Studying the BSA for Mumbai University LLB",
        body: [
          "The BSA is an LLB (3 years) Semester VI paper (BA LLB Semester X, where it also covers forensic evidence). Our semester page has the bare act and past papers.",
        ],
      },
    ],
    faqs: [
      { q: "What is Section 65B of the Evidence Act in BSA?", a: "The certificate requirement for electronic records, Section 65B, is Section 63 of the Bharatiya Sakshya Adhiniyam." },
      { q: "What is Section 32 of the Evidence Act in BSA?", a: "Dying declarations and other statements of persons who cannot be called as witnesses, Section 32, is Section 26 of the BSA." },
      { q: "What is Section 27 of the Evidence Act in BSA?", a: "Discovery of facts from information given by an accused in custody, Section 27, is the proviso to Section 23(2) of the BSA." },
      { q: "How many sections are there in the BSA?", a: "170 sections, compared with 167 in the Indian Evidence Act, 1872." },
    ],
    links: [
      { label: "Read the Bharatiya Sakshya Adhiniyam, 2023 (bare act)", href: "/notes/the-bharatiya-sakshya-adhiniyam-2023" },
      { label: "BNS vs IPC comparison", href: "/guides/bns-vs-ipc-section-comparison" },
      { label: "BNSS vs CrPC comparison", href: "/guides/bnss-vs-crpc-section-comparison" },
      { label: "Mumbai University LLB Semester VI", href: "/mumbai-university-llb/semester-6" },
    ],
  },
  {
    slug: "cpc-important-questions-mumbai-university",
    paper: "Civil Procedure Code, 1908 and Limitation Act, 1963",
    title: "CPC Important Questions · Mumbai University LLB Sem 5",
    description:
      "CPC and Limitation Act important questions for Mumbai University LLB Sem 5 (BA LLB Sem 9), picked from the 2023, 2024 and 2025 papers: repeated short notes, problems and long answers with the Order and section to cite.",
    h1: "CPC important questions for Mumbai University LLB Sem 5",
    eyebrow: "Exam prep · CPC and Limitation Act",
    intro: [
      "These questions are taken from the last three Mumbai University papers for Civil Procedure Code, 1908 and Limitation Act, 1963 (December 2023, November 2024 and December 2025). The ones marked as repeated came in two or all three papers, so prepare them first.",
      "The paper has four questions: one or two sentence answers (any 6 of 8 to 10), short notes (any 2 of 4), situation problems (any 2) and long answers (any 3 of 5, 13 marks each). Name the Order, Rule or Section in every answer; examiners give marks for it.",
    ],
    updated: "2026-12-20",
    sections: [
      {
        h2: "Questions that came again and again",
        body: ["Prepare these first. Each one was asked in at least two of the last three papers."],
        table: {
          head: ["Topic", "Asked in", "Cite"],
          rows: [
            ["Suits by or against minors, next friend; minor attains majority during the suit", "2023, 2024, 2025", "Order XXXII"],
            ["Pauper or indigent person suits", "2023, 2024, 2025", "Order XXXIII"],
            ["Receiver: appointment, powers and duties", "2023, 2024, 2025", "Order XL"],
            ["Letter of request", "2024, 2025", "Section 77, Order XXVI Rule 5"],
            ["Evasive denial", "2024, 2025", "Order VIII Rules 3 to 5"],
            ["Mesne profits", "2023, 2025", "Section 2(12)"],
            ["Adverse possession", "2024, 2025", "Article 65, Limitation Act"],
            ["Appeal, reference, review and revision", "2023, 2024, 2025", "Sections 96, 113, 114, 115"],
            ["Legal disability under the Limitation Act", "2023, 2024", "Sections 6 to 8, Limitation Act"],
            ["Attachment and arrest before judgment", "2023, 2024", "Order XXXVIII"],
            ["Interpleader suit", "2023, 2024", "Section 88, Order XXXV"],
            ["Compensatory costs", "2023, 2025", "Section 35A"],
          ],
        },
      },
      {
        h2: "Short answer questions (Q.1)",
        body: [
          "Who is a next friend? What is a letter of request? Substituted service of summons (Order V Rule 20). Promissory note under the Limitation Act. Evasive denial. Pauper or indigent person. When can the court appoint a receiver? Mesne profits.",
          "Foreign judgment (Section 2(6) and Section 13). Appealable orders (Section 104, Order XLIII). Interrogatories (Order XI). Execution of a decree (Order XXI). When is a suit abated? (Order XXII). Effect of part payment on limitation (Section 19, Limitation Act).",
          "Cause of action. Two duties of a court receiver. Purpose of the Limitation Act, 1963. Court which passed a decree (Section 37). Interpleader suit. Stay of suit (Section 10). Prescribed period (Section 2(j), Limitation Act). Necessary party (Order I).",
        ],
      },
      {
        h2: "Short notes (Q.2)",
        body: [
          "Interest, costs and compensatory costs (Sections 34, 35, 35A). Amendment of pleadings (Order VI Rule 17). Effect of acknowledgement in writing on limitation (Section 18, Limitation Act). Res subjudice (Section 10).",
          "Receiver, his powers and duties. Legal disability and limitation. Suit against the Government (Sections 79 and 80, Order XXVII). Adverse possession.",
          "Exclusion of time of proceeding bona fide in a court without jurisdiction (Section 14, Limitation Act). Attachment before judgment. Temporary injunctions (Order XXXIX). Commissions (Section 75, Order XXVI).",
        ],
      },
      {
        h2: "Situation problems (Q.3)",
        body: [
          "A minor sues through a next friend and turns 18 while the suit is pending: what can he do, and what if the suit was badly filed? This came in all three papers. Answer from Order XXXII Rules 12 and 13.",
          "Set-off: the defendant says the plaintiff's goods were defective and wants his loss adjusted against the plaintiff's claim (Order VIII Rule 6, legal and equitable set-off).",
          "A suit against the Government filed without notice: is notice under Section 80 mandatory, and what happens if it is not given? Order II Rule 2: rent for three years is due but the landlord sues only for one year; can he sue later for the rest?",
          "Is a suit about the right to worship in a temple of a civil nature? (Section 9). A foreign judgment from a Portuguese court: what is it called and on what grounds can it be challenged? (Section 13). An easement over a neighbour's land: what must be proved, and how does it change if the land belongs to the Government? (Section 25, Limitation Act: 20 years, 30 years against the Government). Re-examination of a judgment by the same court is review (Section 114, Order XLVII).",
        ],
      },
      {
        h2: "Long answers (Q.4)",
        body: [
          "Summary suits (Order XXXVII). Rejection of plaint and return of plaint (Order VII Rules 10 and 11). Place of suing (Sections 15 to 20). Appeal, revision and review. Adverse possession.",
          "Reference, review and revision. Acquisition of rights by prescription (Sections 25 and 26, Limitation Act). Arrest and attachment before judgment. Suits by and against minors. Interpleader suit.",
          "Decree: meaning, kinds, contents and how it differs from an order (Section 2(2) and 2(14)). First appeals (Sections 96 to 99, Order XLI). Legal disability under the Limitation Act. Suits by indigent persons.",
        ],
      },
    ],
    faqs: [
      { q: "Which CPC topics are most important for Mumbai University exams?", a: "Suits by minors and next friend (Order XXXII), indigent person suits (Order XXXIII), receiver (Order XL), appeal, review and revision, and adverse possession. Each came in two or all three of the last three papers." },
      { q: "How many marks is the CPC paper?", a: "75 marks in 2 hours 30 minutes since 2024 (the 2023 paper was 60 marks in 2 hours). Q.1, Q.2 and Q.3 carry 12 marks each and Q.4 carries 39." },
      { q: "Is the Limitation Act part of the CPC paper?", a: "Yes. The paper is Civil Procedure Code, 1908 and Limitation Act, 1963, and every year has Limitation Act questions such as legal disability, acknowledgement, part payment and adverse possession." },
      { q: "Where can I download CPC previous year question papers?", a: "LawAce has the CPC question papers for 2023-24, 2024-25 and 2025-26 as free PDFs, linked below." },
    ],
    links: [
      { label: "CPC question paper 2025-26", href: "/notes/cpc-and-limitation-act-question-paper-2025-26" },
      { label: "CPC notes PDF", href: "/notes/cpc-and-limitation-act-sem-v-notes" },
      { label: "Mumbai University LLB Semester V", href: "/mumbai-university-llb/semester-5" },
    ],
  },
  {
    slug: "labour-law-2-important-questions-mumbai-university",
    paper: "Labour Law and Industrial Relations II",
    title: "Labour Law 2 Important Questions · Mumbai University",
    description:
      "Labour Law 2 (LLIR 2) important questions for Mumbai University LLB Sem 5, picked from the 2024 and 2025 papers: Code on Social Security, 2020 and OSH Code, 2020 definitions, short notes, problems and long answers.",
    h1: "Labour Law 2 important questions for Mumbai University LLB Sem 5",
    eyebrow: "Exam prep · Labour Law and Industrial Relations II",
    intro: [
      "These questions come from the Mumbai University papers for Labour Law and Industrial Relations II from November 2024 and December 2025. Since the labour codes came in, the whole paper is on two laws: the Code on Social Security, 2020 and the Occupational Safety, Health and Working Conditions (OSH) Code, 2020.",
      "The paper is 75 marks: definitions in two sentences (any 6 of 8), short notes (any 2 of 4), problems with reasons (any 2) and long answers (any 3 of 5).",
    ],
    updated: "2026-12-20",
    sections: [
      {
        h2: "Questions that came in both papers",
        body: ["The examiner keeps going back to gratuity, maternity benefit, EPF, compensation for injury, gig workers and women's employment. Learn these well."],
        table: {
          head: ["Topic", "Law", "Asked in"],
          rows: [
            ["Gratuity: who gets it, after how many years, how much", "Code on Social Security", "2024, 2025"],
            ["Maternity benefit: eligibility and what it gives", "Code on Social Security", "2024, 2025"],
            ["Employees' Provident Fund: when it applies, benefits", "Code on Social Security", "2024, 2025"],
            ["Compensation for injury and disablement", "Code on Social Security", "2024, 2025"],
            ["Gig worker", "Code on Social Security", "2024, 2025"],
            ["Dependent", "Code on Social Security", "2024, 2025"],
            ["Employment of women", "OSH Code", "2024, 2025"],
            ["Social security organisations and boards", "Code on Social Security", "2024, 2025"],
          ],
        },
      },
      {
        h2: "Definitions (Q.1)",
        body: [
          "Code on Social Security, 2020: contract labour, building worker, dependent, gig worker, gratuity, disablement, objective of the Code, purpose of the Employees' Provident Fund, social security cess for building and construction workers, roles of social security organisations.",
          "OSH Code, 2020: godown, working journalist, factory, manufacturing process.",
        ],
      },
      {
        h2: "Short notes (Q.2)",
        body: [
          "Object and salient features of the Code on Social Security, 2020. Board of Trustees of the Employees' Provident Fund. Gratuity under the Code. Maternity benefit and when it is given.",
          "Role and functions of social security organisations and their effect on workers' welfare. Inter-state migrant workers under the OSH Code. Penalties for not complying with the OSH Code.",
        ],
      },
      {
        h2: "Problems with reasons (Q.3)",
        body: [
          "A worker resigns after five years: is he entitled to gratuity, and under which provision? (Gratuity needs five years of continuous service, except on death or disablement.) A construction worker has not been paid gratuity: what are the conditions, how is it calculated, and what can he do?",
          "A startup with 100 employees begins deducting EPF: under which law, and what are the benefits to workers? (EPF applies to establishments with 20 or more employees.)",
          "A factory worker loses both hands in an accident: what is total disablement, and how much compensation is payable? A worker hurt by a faulty machine: what is the employer's duty, and how does he claim compensation?",
          "A gig worker delivering food is injured on the road: how does he claim social security, and what is the employer's liability? An IT employee two years into the job asks for maternity leave: is she eligible, and what is the object of maternity benefit? (She must have worked 80 days in the 12 months before delivery; the benefit is up to 26 weeks.)",
          "A plantation worker's housing has no clean water or ventilation: which OSH Code provisions cover living conditions, and what can he do?",
        ],
      },
      {
        h2: "Long answers (Q.4)",
        body: [
          "Need for inclusive social protection under the Code on Social Security, its benefits and the types of workers it covers. Employees' compensation under the Code. Employment of women under the OSH Code. Duties of employers and employees under the OSH Code. Functions of the National Occupational Safety and Health Advisory Board.",
          "Role of authorities in assessment, compliance and recovery under the Code on Social Security. Safety committees under the OSH Code. How compensation is determined and distributed. Employment of women under the OSH Code. Duties of contractors and principal employers towards contract workers.",
        ],
      },
    ],
    faqs: [
      { q: "What is the syllabus of Labour Law 2 in Mumbai University?", a: "Labour Law and Industrial Relations II in Sem 5 now covers the Code on Social Security, 2020 and the Occupational Safety, Health and Working Conditions Code, 2020." },
      { q: "Which Labour Law 2 topics are most important?", a: "Gratuity, maternity benefit, Employees' Provident Fund, compensation for injury, gig workers under the Code on Social Security, and employment of women under the OSH Code. All of them came in both the 2024 and 2025 papers." },
      { q: "Is Labour Law 2 the same as LLIR 2?", a: "Yes. Labour Law 2, Labour Law II and LLIR 2 are short names for Labour Law and Industrial Relations II, the Sem 5 paper of the Mumbai University 3-year LLB." },
      { q: "Where can I download Labour Law 2 question papers?", a: "LawAce has the 2024-25 and 2025-26 Labour Law 2 question papers and Labour Law 2 notes as free PDFs, linked below." },
    ],
    links: [
      { label: "Labour Law 2 question paper 2025-26", href: "/notes/labour-law-ii-question-paper-2025-26" },
      { label: "Labour Law 2 notes PDF", href: "/notes/labour-law-ii-sem-v-notes" },
      { label: "Mumbai University LLB Semester V", href: "/mumbai-university-llb/semester-5" },
    ],
  },
  {
    slug: "bnss-important-questions-mumbai-university",
    paper: "Bharatiya Nagarik Suraksha Sanhita, 2023, Juvenile Justice Act, 2015 and POCSO Act, 2012",
    title: "BNSS Important Questions · Mumbai University LLB Sem 5",
    description:
      "BNSS (CrPC), JJ Act and POCSO important questions for Mumbai University LLB Sem 5, from the 2024 and 2025 papers: short answers, short notes, problems and long answers with the BNSS section to cite.",
    h1: "BNSS important questions for Mumbai University LLB Sem 5",
    eyebrow: "Exam prep · BNSS, JJ Act and POCSO",
    intro: [
      "These questions come from the Mumbai University papers for Bharatiya Nagarik Suraksha Sanhita, 2023, the Juvenile Justice Act, 2015 and the POCSO Act, 2012, from December 2024 and December 2025. This paper replaced Criminal Procedure Code (CrPC) after July 2024, so cite the BNSS section and, where it helps, the old CrPC section in brackets.",
      "The paper is 75 marks and bilingual (English and Marathi): short answers (any 6 of 8), short notes (any 2 of 4), situation problems (any 2) and long answers (any 3 of 5).",
    ],
    updated: "2026-12-20",
    sections: [
      {
        h2: "Topics to prepare first",
        body: ["Appeals and the Juvenile Justice Act came in both papers. Bail, transfer of cases, maintenance and plea bargaining each came once and are long-answer favourites."],
        table: {
          head: ["Topic", "BNSS section (old CrPC)", "Asked in"],
          rows: [
            ["Bail in non-bailable offences, role of the court", "480 (437)", "2024"],
            ["Appeals: kinds, appeal against acquittal", "415, 419 (374, 378)", "2024, 2025"],
            ["Transfer of criminal cases", "446, 447, 448 (406, 407, 408)", "2025"],
            ["Maintenance of wife and children", "144 (125)", "2025"],
            ["Zero FIR, FIR", "173 (154)", "2024"],
            ["Plea bargaining", "289 to 300 (265A to 265L)", "2025"],
            ["Reference and revision", "436 to 445 (395 to 405)", "2025"],
            ["Child in conflict with law, heinous offence, trial as adult", "JJ Act Sections 2(33), 15, 18", "2024, 2025"],
            ["Child Welfare Committee, Juvenile Justice Board", "JJ Act Sections 4, 27", "2024, 2025"],
          ],
        },
      },
      {
        h2: "Short answer questions (Q.1)",
        body: [
          "Object of the BNSS, 2023. Complaint. Child pornography under the POCSO Act. When can a charge be altered? (Section 239, CrPC 216). Offences tried as summons cases. Two kinds of appeal. Limitation for taking cognizance (Section 514, CrPC 468). Who is a juvenile?",
          "Bail bond and surety bond. Audio-video electronic means. Directorate of Prosecution (Section 20). Public place. Chargesheet (Section 193, CrPC 173). Zero FIR. Community service. Juvenile under the JJ Act.",
        ],
      },
      {
        h2: "Short notes (Q.2)",
        body: [
          "Public to aid magistrates and police (Sections 31 to 33). Plea bargaining. Reference and revision. Child Welfare Committee.",
          "Complaints to magistrates (Sections 223 to 226). Procedure of arrest under the BNSS. Powers and functions of the Juvenile Justice Board. Bail provisions under the BNSS.",
        ],
      },
      {
        h2: "Situation problems (Q.3)",
        body: [
          "A wife living apart claims maintenance for herself and two children, one a disabled 19-year-old: who can claim and who cannot, and when can the husband refuse? (Section 144.)",
          "A person under preventive detention must attend a civil hearing: how is his attendance secured, and who cannot be removed from prison? A case pending in a Sessions Court in one State is to be moved to another State: when and how, and which court has the power? (Section 446, Supreme Court.)",
          "A couple adopt their nephew and the registrar refuses because Muslim personal law does not recognise adoption: can they adopt under the JJ Act, and what is the procedure?",
          "A 16½-year-old commits a heinous offence: can he be tried as an adult? An accused in a non-bailable offence asks for bail: can the court give it? An accused acquitted of attempt to murder: where does the appeal lie and can the victim appeal? A person convicted by the High Court in extraordinary original jurisdiction: where can he appeal?",
        ],
      },
      {
        h2: "Long answers (Q.4)",
        body: [
          "Major changes in the BNSS, 2023 compared with the CrPC, 1973. Constitution and powers of the Child Welfare Committee. Powers of police to investigate and forfeit property. Non-bailable offences with case law. Trial before a Court of Session (Sections 248 to 260).",
        ],
      },
    ],
    faqs: [
      { q: "Is BNSS the same as CrPC for Mumbai University LLB?", a: "Yes. From 2024-25 the Sem 5 criminal procedure paper is the Bharatiya Nagarik Suraksha Sanhita, 2023 with the JJ Act and POCSO Act. It replaced the Code of Criminal Procedure, 1973 (CrPC)." },
      { q: "Which BNSS topics are most important?", a: "Bail, appeals, transfer of cases, maintenance (Section 144), plea bargaining, reference and revision, and the Juvenile Justice Act (heinous offences, Juvenile Justice Board, Child Welfare Committee)." },
      { q: "Is the BNSS paper in Marathi too?", a: "Yes. Recent Mumbai University BNSS papers print every question in English and Marathi, and you can answer in either." },
      { q: "Where can I find BNSS and CrPC question papers?", a: "LawAce has the BNSS question papers for 2024-25 and 2025-26 and the older CrPC paper, all as free PDFs, linked below." },
    ],
    links: [
      { label: "BNSS question paper 2025-26", href: "/notes/bnss-jj-act-and-pocso-question-paper-2025-26" },
      { label: "BNSS vs CrPC section comparison", href: "/guides/bnss-vs-crpc-section-comparison" },
      { label: "Mumbai University LLB Semester V", href: "/mumbai-university-llb/semester-5" },
    ],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guideForPaper = (paper?: string | null) => (paper ? GUIDES.find((g) => g.paper === paper) : undefined);
