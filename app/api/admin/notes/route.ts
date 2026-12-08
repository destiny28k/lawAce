import { isAdmin } from "@/lib/admin";
import { env, slugify } from "@/lib/notes";
import { papersFor, type CourseId } from "@/lib/syllabus";

const TYPES = ["notes", "brief", "pyq", "moot", "act", "syllabus"];
const MAX_BYTES = 50 * 1024 * 1024;

const bad = (error: string, status = 400) => Response.json({ error }, { status });

/** Upload one PDF note: the file goes to R2, its details to D1. */
export async function POST(req: Request) {
  if (!(await isAdmin())) return bad("Please sign in again.", 401);

  const f = await req.formData();
  const s = (k: string) => String(f.get(k) ?? "").trim();
  const title = s("title");
  const type = s("type");
  const university = s("university") || "mu";
  const course = s("course") as CourseId;
  const semester = Number(s("semester"));
  const paperName = s("paper");
  const file = f.get("file");

  if (!title) return bad("Add a title.");
  if (!TYPES.includes(type)) return bad("Pick a note type.");
  const paper = papersFor(university, course, semester).find((p) => p.name === paperName);
  if (!paper) return bad("Pick a subject from the syllabus.");
  if (!(file instanceof File) || file.size === 0) return bad("Attach a PDF.");
  if (file.size > MAX_BYTES) return bad("The PDF is over 50 MB.");

  const bytes = await file.arrayBuffer();
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") return bad("That file isn't a PDF.");

  const { DB, FILES } = await env();

  // A readable, unique slug: "law-of-crimes-unit-1", then "-2", "-3"… if taken.
  const base = slugify(title) || "note";
  let slug = base;
  for (let i = 2; await DB.prepare("SELECT 1 FROM notes WHERE slug = ?").bind(slug).first(); i++) slug = `${base}-${i}`;

  const key = `notes/${slug}.pdf`;
  await FILES.put(key, bytes, { httpMetadata: { contentType: "application/pdf" } });

  const pages = Number(s("pages")) || null;
  const row = await DB.prepare(
    `INSERT INTO notes (slug, title, summary, type, university, course, semester, paper, subject, author, pages, file_key, file_size)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
  )
    .bind(slug, title, s("summary"), type, university, course, semester, paper.name, paper.shelf ?? null,
      s("author") || "LawAce", pages, key, file.size)
    .first<{ id: number }>();

  return Response.json({ slug, id: row?.id });
}
