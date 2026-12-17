import { GUIDES } from "@/lib/guides";
import { listNotes } from "@/lib/notes";
import { ROMAN } from "@/lib/data";
import { SITE_URL, semUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const notes = await listNotes(1000);
  const own = notes.filter((n) => n.type === "notes");
  const acts = notes.filter((n) => n.type === "act");
  const body = `# LawAce

> Free study library for University of Mumbai law students (LLB 3 years and BA LLB 5 years): notes, past question papers, bare acts, syllabus and exam rules, sorted by semester and paper. Also plain-English guides to India's new criminal laws (BNS, BNSS, BSA).

## Semester pages
${[1, 2, 3, 4, 5, 6].map((s) => `- [Mumbai University LLB Semester ${ROMAN[s - 1]}](${SITE_URL}${semUrl(s)})`).join("\n")}

## Guides
${GUIDES.map((g) => `- [${g.h1}](${SITE_URL}/guides/${g.slug}): ${g.description}`).join("\n")}

## Notes by LawAce
${own.map((n) => `- [${n.title}](${SITE_URL}/notes/${n.slug})`).join("\n")}

## Bare acts
${acts.map((n) => `- [${n.title}](${SITE_URL}/notes/${n.slug})`).join("\n")}

## About
- [About LawAce](${SITE_URL}/about)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
