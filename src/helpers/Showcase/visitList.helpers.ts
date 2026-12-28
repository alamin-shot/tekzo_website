import { isList } from "@/lib/json";

/** Slugs kept under a key for this visit (sessionStorage), oldest first. */
export function readVisitList(key: string): string[] {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    return isList(stored) ? stored.filter((slug): slug is string => typeof slug === "string") : [];
  } catch {
    return [];
  }
}

export function addToVisitList(key: string, slug: string): void {
  try {
    sessionStorage.setItem(key, JSON.stringify([...new Set([...readVisitList(key), slug])]));
  } catch {
    // Private windows may refuse storage; the find still counts on this page
  }
}
