/**
 * Long-form guides that answer what students and the public search for about the
 * new criminal laws. Section numbers are checked against the bare acts on LawAce.
 */
export type Guide = {
  slug: string;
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
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
