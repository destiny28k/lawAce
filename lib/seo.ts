export const SITE_URL = "https://lawace.in";
export const SITE_NAME = "LawAce";

/** "Semester V" style label and the URL of the LLB (3 years) semester hub page. */
export const semUrl = (sem: number) => `/mumbai-university-llb/semester-${sem}`;

export const ORG = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  description: "Free notes, past papers, bare acts and syllabus for Mumbai University LLB and BA LLB students.",
};

export function breadcrumbs(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
