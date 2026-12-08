import { ADMIN_COOKIE, tokenFor } from "@/lib/admin";

/** Checks the admin password and sets the session cookie. Redirects are relative so the cookie's host always matches. */
export async function POST(req: Request) {
  const form = await req.formData();
  const token = await tokenFor(String(form.get("password") ?? ""));
  if (!token) return new Response(null, { status: 303, headers: { Location: "/admin?error=1" } });

  const secure = new URL(req.url).protocol === "https:" ? "; Secure" : "";
  return new Response(null, {
    status: 303,
    headers: {
      Location: "/admin",
      "Set-Cookie": `${ADMIN_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000${secure}`,
    },
  });
}
