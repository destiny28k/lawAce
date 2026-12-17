import type { MetadataRoute } from "next";
import { listNotes } from "@/lib/notes";

// Built from the database on each request, so new uploads appear without a redeploy.
export const dynamic = "force-dynamic";

const SITE = "https://lawace.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const notes = await listNotes(1000);
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    ...notes.map((n) => ({
      url: `${SITE}/notes/${n.slug}`,
      lastModified: new Date(n.created_at.replace(" ", "T") + "Z"),
      changeFrequency: "monthly" as const,
      priority: n.type === "notes" ? 0.9 : 0.7,
    })),
  ];
}
