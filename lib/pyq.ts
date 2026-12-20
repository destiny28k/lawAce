/**
 * Past papers come as one PDF per exam year (`year` set) plus, for most papers, one PDF with
 * every year together (`year` null). Pages show them as one entry per paper with year buttons.
 */

type PyqLike = { slug: string; title: string; type: string; paper: string; year: string | null };

export type PyqSet<T extends PyqLike> = {
  /** Short paper name for headings, e.g. "Constitutional Law I". */
  name: string;
  /** The all-years PDF, if there is one. */
  all: T | null;
  /** Single-year PDFs, newest first. */
  years: T[];
};

/** "Constitutional Law I: past papers 2023-24 to 2025-26" → "Constitutional Law I". */
export const pyqName = (title: string) => title.split(":")[0].trim();

/** Year button text; papers set under the old criminal laws say which act they cover. */
export function yearLabel(d: { title: string; year: string | null }) {
  const old = /\((IPC|CrPC|Evidence Act)\)/.exec(d.title)?.[1];
  return old ? `${d.year} · ${old}` : (d.year ?? "All years");
}

/** Groups past papers by paper, keeping the order in which each paper first appears. */
export function groupPyq<T extends PyqLike>(rows: T[]): PyqSet<T>[] {
  const sets = new Map<string, PyqSet<T>>();
  for (const r of rows) {
    if (r.type !== "pyq") continue;
    let s = sets.get(r.paper);
    if (!s) sets.set(r.paper, (s = { name: "", all: null, years: [] }));
    if (r.year) s.years.push(r);
    else s.all = r;
  }
  for (const s of sets.values()) {
    s.years.sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));
    s.name = pyqName((s.all ?? s.years.find((y) => !/\((IPC|CrPC|Evidence Act)\)/.test(y.title)) ?? s.years[0]).title);
  }
  return [...sets.values()];
}

/** "2023-24 to 2025-26", or the one year. */
export function yearSpan(years: { year: string | null }[]) {
  const ys = years.map((y) => y.year!).sort();
  return ys.length > 1 ? `${ys[0]} to ${ys[ys.length - 1]}` : (ys[0] ?? "");
}
