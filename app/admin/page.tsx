import type { Metadata } from "next";
import Logo from "@/components/Logo";
import AdminPanel from "@/components/AdminPanel";
import { isAdmin } from "@/lib/admin";
import { listNotes } from "@/lib/notes";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin · LawAce", robots: { index: false, follow: false } };

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const signedIn = await isAdmin();
  const error = (await searchParams).error;

  return (
    <main className="admin">
      <div className="admin-bar">
        <Logo />
        {signedIn && (
          <form action="/api/admin/logout" method="post">
            <button className="btn line">Sign out</button>
          </form>
        )}
      </div>

      {signedIn ? (
        <AdminPanel
          notes={(await listNotes(500)).map((n) => ({
            id: n.id,
            slug: n.slug,
            title: n.title,
            paper: n.paper,
            course: n.course,
            semester: n.semester,
            type: n.type,
            created_at: n.created_at,
          }))}
        />
      ) : (
        <form className="admin-login" action="/api/admin/login" method="post">
          <h1>Admin sign in</h1>
          <p>Only for uploading and managing notes.</p>
          <input type="password" name="password" placeholder="Admin password" autoComplete="current-password" required autoFocus />
          {error && <p className="admin-err">That password didn&apos;t match.</p>}
          <button className="btn dark">Sign in</button>
        </form>
      )}
    </main>
  );
}
