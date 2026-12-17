import type { MetadataRoute } from "next";
import { listNotes } from "@/lib/notes";
import { GUIDES } from "@/lib/guides";
import { semUrl } from "@/lib/seo";

// Built from the database on each request, so new uploads appear without a redeploy.
export const dynamic = "force-dynamic";

const SITE = "https://lawace.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = await listNotes(1000);
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/mumbai-university-llb`, changeFrequency: "weekly", priority: 0.9 },
    ...[1, 2, 3, 4, 5, 6].map((s) => ({ url: `${SITE}${semUrl(s)}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    { url: `${SITE}/guides`, changeFrequency: "weekly", priority: 0.8 },
    ...GUIDES.map((g) => ({ url: `${SITE}/guides/${g.slug}`, lastModified: new Date(g.updated), changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${SITE}/about`, changeFrequency: "yearly", priority: 0.4 },
    ...notes.map((n) => ({
      url: `${SITE}/notes/${n.slug}`,
      lastModified: new Date(n.created_at.replace(" ", "T") + "Z"),
      changeFrequency: "monthly" as const,
      priority: n.type === "notes" ? 0.9 : 0.7,
    })),
  ];
}
