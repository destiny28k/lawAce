import { ADMIN_COOKIE } from "@/lib/admin";

export async function POST() {
  return new Response(null, {
    status: 303,
    headers: { Location: "/admin", "Set-Cookie": `${ADMIN_COOKIE}=; Path=/; Max-Age=0` },
  });
}
