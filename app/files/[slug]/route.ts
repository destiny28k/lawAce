import { getNote, env } from "@/lib/notes";

/** Serves a note's PDF from R2, inline so it opens in the browser's viewer. */
export async function GET(req: Request, ctx: RouteContext<"/files/[slug]">) {
  const { slug } = await ctx.params;
  const note = await getNote(slug.replace(/\.pdf$/, ""));
  if (!note) return new Response("Not found", { status: 404 });

  const obj = await (await env()).FILES.get(note.file_key);
  if (!obj) return new Response("Not found", { status: 404 });

  const download = new URL(req.url).searchParams.has("download");
  return new Response(obj.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(obj.size),
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${note.slug}.pdf"`,
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
