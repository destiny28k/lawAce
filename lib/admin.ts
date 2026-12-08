import "server-only";
import { cookies } from "next/headers";
import { env } from "./notes";

/**
 * One shared admin password, kept as a Cloudflare secret (ADMIN_PASSWORD).
 * The session cookie holds a SHA-256 of the password, so changing the secret signs everyone out.
 * With no secret set, nobody can sign in.
 */
export const ADMIN_COOKIE = "lawace_admin";

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function expectedToken() {
  const pw = (await env()).ADMIN_PASSWORD as string | undefined;
  return pw ? sha256(`lawace-admin:${pw}`) : null;
}

/** Constant-time compare, so the check doesn't leak how much of a guess was right. */
function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function tokenFor(password: string) {
  const want = await expectedToken();
  if (!want) return null;
  const got = await sha256(`lawace-admin:${password}`);
  return same(got, want) ? want : null;
}

export async function isAdmin() {
  const want = await expectedToken();
  const got = (await cookies()).get(ADMIN_COOKIE)?.value;
  return !!want && !!got && same(got, want);
}
