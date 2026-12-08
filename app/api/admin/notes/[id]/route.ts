import { isAdmin } from "@/lib/admin";
import { env } from "@/lib/notes";

/** Remove a note and its PDF. */
export async function DELETE(_req: Request, ctx: RouteContext<"/api/admin/notes/[id]">) {
  if (!(await isAdmin())) return Response.json({ error: "Please sign in again." }, { status: 401 });
  const { id } = await ctx.params;
  const { DB, FILES } = await env();
  const row = await DB.prepare("SELECT file_key FROM notes WHERE id = ?").bind(Number(id)).first<{ file_key: string }>();
  if (!row) return Response.json({ error: "Not found." }, { status: 404 });
  await FILES.delete(row.file_key);
  await DB.prepare("DELETE FROM notes WHERE id = ?").bind(Number(id)).run();
  return Response.json({ ok: true });
}
