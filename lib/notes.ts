import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { NoteType } from "./data";

/** What a page needs to show a note card or a note page. */
export type NoteRow = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  type: NoteType;
  university: string;
  course: "llb3" | "llb5" | "llm";
  semester: number;
  paper: string;
  subject: string | null;
  author: string;
  pages: number | null;
  file_key: string;
  file_size: number;
  /** Academic year of a single-year past paper, e.g. "2025-26"; null otherwise. */
  year: string | null;
  created_at: string;
};

export async function env() {
  return (await getCloudflareContext({ async: true })).env;
}

const COLS =
  "id, slug, title, summary, type, university, course, semester, paper, subject, author, pages, file_key, file_size, year, created_at";

export async function listNotes(limit = 300): Promise<NoteRow[]> {
  const { DB } = await env();
  const { results } = await DB.prepare(
    `SELECT ${COLS} FROM notes WHERE published = 1 ORDER BY created_at DESC, id DESC LIMIT ?`,
  )
    .bind(limit)
    .all<NoteRow>();
  return results;
}

export async function getNote(slug: string): Promise<NoteRow | null> {
  const { DB } = await env();
  return DB.prepare(`SELECT ${COLS} FROM notes WHERE slug = ? AND published = 1`).bind(slug).first<NoteRow>();
}

/** Every published document for one LLB (3 years) semester, our own notes first. */
export async function notesForSemester(sem: number): Promise<NoteRow[]> {
  const { DB } = await env();
  const { results } = await DB.prepare(
    `SELECT ${COLS} FROM notes WHERE published = 1 AND university = 'mu' AND course = 'llb3' AND semester = ?
     ORDER BY (type = 'notes') DESC, type, title`,
  )
    .bind(sem)
    .all<NoteRow>();
  return results;
}

/**
 * Other documents for the same paper, for the "more in this subject" list on a note page.
 * Single-year past papers are left out (the all-years PDF stands for them); on a past-paper page
 * every past paper is left out, because its year buttons already link them.
 */
export async function relatedNotes(n: NoteRow, limit = 4): Promise<NoteRow[]> {
  const { DB } = await env();
  const { results } = await DB.prepare(
    `SELECT ${COLS} FROM notes WHERE published = 1 AND university = ? AND course = ? AND paper = ? AND id != ?
     AND year IS NULL AND (? = 0 OR type != 'pyq')
     ORDER BY created_at DESC LIMIT ?`,
  )
    .bind(n.university, n.course, n.paper, n.id, n.type === "pyq" ? 1 : 0, limit)
    .all<NoteRow>();
  return results;
}

/** Every published past paper for this paper (each year and all years), for the year buttons. */
export async function pastPapersFor(n: NoteRow): Promise<NoteRow[]> {
  const { DB } = await env();
  const { results } = await DB.prepare(
    `SELECT ${COLS} FROM notes WHERE published = 1 AND type = 'pyq' AND university = ? AND course = ? AND paper = ?`,
  )
    .bind(n.university, n.course, n.paper)
    .all<NoteRow>();
  return results;
}

/**
 * "mu|Contract II" → number of notes, so the picker knows which papers have notes.
 * Keyed by paper name, not course: BA LLB Sem V–X share the LLB (3 years) papers,
 * so a document filed once shows up under both courses.
 */
export async function paperCounts(): Promise<Record<string, number>> {
  const { DB } = await env();
  const { results } = await DB.prepare(
    // All of a paper's past papers (each year and all years) count as one.
    "SELECT university, paper, COUNT(DISTINCT CASE WHEN type = 'pyq' THEN 'pyq' ELSE id END) AS n FROM notes WHERE published = 1 GROUP BY 1, 2",
  ).all<{ university: string; paper: string; n: number }>();
  return Object.fromEntries(results.map((r) => [`${r.university}|${r.paper}`, r.n]));
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
