import { cookies } from "next/headers";

// Not a "use server" file on purpose: this helper must not become a callable action.

// Same cookies for every sign-in path (password, register, social).
export async function setAuthCookies(token: unknown): Promise<void> {
  const cookieStore = await cookies();
  // (cookies().set stringifies the value; tokens are strings from the API)
  cookieStore.set("auth_token", String(token), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
  // readable (non-httpOnly) marker so client components can skip
  // authenticated calls without needing a round trip
  cookieStore.set("has_auth", "1", {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}
