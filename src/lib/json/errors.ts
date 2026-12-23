import { rec } from "@/lib/json/guards";

/** `err.message` from a caught value (undefined when absent). */
export function errMessage(err: unknown): unknown {
  return rec(err)?.message;
}

/** `err?.digest?.startsWith("NEXT_REDIRECT")` — Next.js redirect errors must be rethrown. */
export function isNextRedirect(err: unknown): boolean {
  const digest = rec(err)?.digest;
  return typeof digest === "string" && digest.startsWith("NEXT_REDIRECT");
}
