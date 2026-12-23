import { rec } from "@/lib/json";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Forgotten password (browser → backend). A server error page can be HTML, so
// the body is read as text first and only then parsed.
async function postJson(path: string, body: unknown): Promise<unknown> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let data: unknown = {};
  try {
    data = JSON.parse(text);
  } catch {
    /* server returned HTML/non-JSON */
  }
  if (!res.ok) throw new Error(String(rec(data)?.message || `Request failed (${res.status}). Please try again.`));
  return data;
}

export const sendResetCode = (body: unknown): Promise<unknown> => postJson("/auth/forgot-password", body);
export const verifyResetCode = (body: unknown): Promise<unknown> => postJson("/auth/verify-otp", body);
export const saveNewPassword = (body: unknown): Promise<unknown> => postJson("/auth/confirm-password", body);
