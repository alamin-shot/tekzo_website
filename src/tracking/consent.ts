import type { ConsentChoice } from "@/types/consent";

const KEY = "cookie_consent"; // localStorage: "accepted:<time>" or "declined:<time>"
const ASK_AGAIN_AFTER_MS = 180 * 24 * 60 * 60 * 1000;
const TAG_COOKIE = /^(_fb[pc]|_ttp|_tt_.*|ttclid|ttcsid.*|_ga(_.*)?|_gid|_gat.*|_gcl_.*|_cl(ck|sk)|_uet.*)$/;

/** The visitor's answer, or null when there is none, it is too old, or storage is blocked. */
export function readConsent(): ConsentChoice | null {
  try {
    const [choice, time] = (localStorage.getItem(KEY) ?? "").split(":");
    if (choice !== "accepted" && choice !== "declined") return null;
    return Date.now() - Number(time) < ASK_AGAIN_AFTER_MS ? choice : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    localStorage.setItem(KEY, `${choice}:${Date.now()}`);
  } catch { /* storage is blocked: the answer lasts until the page is left */ }
}

/** Removes the cookies that the Google, Meta, TikTok and Microsoft tags left on this site. */
export function clearTagCookies(): void {
  try {
    const names = document.cookie.split("; ").map((part) => part.split("=")[0]).filter((name) => TAG_COOKIE.test(name));
    // A cookie is only removed with the domain it was set on, and tags pick the widest one they can.
    const labels = window.location.hostname.split(".");
    const domains = ["", ...labels.map((_, at) => `; domain=.${labels.slice(at).join(".")}`)];
    for (const name of names) for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
  } catch { /* cookies are blocked, so there are none */ }
}
