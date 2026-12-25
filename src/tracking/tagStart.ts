import { pushDataLayer } from "@/tracking/dataLayer";
import type { TagGroupEvent } from "@/types/tracking";

// When the Google, Meta, TikTok and Clarity tags start.

const WAIT_MS = 6000; // the first taps and the page itself go first
const LONGEST_WAIT_MS = 15000; // for the rare page whose "load" never fires
const TICK_MS = 250;
const GAP_MS = 1000; // between two groups, and after a tap
const LONGEST_GAP_MS = 5000; // for someone who never stops tapping
const GIVE_UP_MS = 30000; // the tag manager is blocked

/** Tag Manager can start one tag on each of these, so they don't all run at once. */
const GROUPS: TagGroupEvent["event"][] = ["tags_meta", "tags_tiktok", "tags_clarity"];

let hasStarted = false;
/** A started tag can't be unloaded, only left behind with a fresh page. */
export const haveTagsStarted = (): boolean => hasStarted;

/**
 * Calls `start` once, when the page has loaded and has a quiet moment. Right away
 * after an order, because people leave that page quickly. Returns a way to cancel.
 */
export function whenPageIsQuiet(isOrderDone: boolean, start: () => void): () => void {
  const timers: ReturnType<typeof setTimeout>[] = [];
  let isOver = false;
  const cancel = () => {
    isOver = true;
    timers.forEach(clearTimeout);
    window.removeEventListener("load", onLoad);
  };
  const run = () => {
    if (isOver) return;
    cancel();
    hasStarted = true;
    start();
  };
  const wait = isOrderDone ? 0 : WAIT_MS;
  function onLoad() {
    if (typeof requestIdleCallback !== "function") timers.push(setTimeout(run, wait + 1500));
    // A new task, so the idle moment is not part of a tap that is still being handled.
    else timers.push(setTimeout(() => requestIdleCallback(() => timers.push(setTimeout(run, 0)), { timeout: isOrderDone ? 500 : 3000 }), wait));
  }

  if (document.readyState === "complete") onLoad();
  else window.addEventListener("load", onLoad, { once: true });
  timers.push(setTimeout(run, LONGEST_WAIT_MS));
  return cancel;
}

let isAnnounced = false;

/** Announces the tag groups one by one, never just after a tap. After an order, all at once. Once per page load. */
export function announceTagGroups(isOrderDone: boolean): void {
  if (isAnnounced) return;
  isAnnounced = true;
  const groups = [...GROUPS];
  if (isOrderDone) return groups.forEach((event) => pushDataLayer({ event }));

  const begin = Date.now();
  let lastGroup = 0;
  let lastTap = 0;
  const onTap = () => { lastTap = Date.now(); };
  const taps = ["pointerdown", "keydown"];
  taps.forEach((type) => window.addEventListener(type, onTap, { capture: true, passive: true }));

  const timer = setInterval(() => {
    const now = Date.now();
    if (window.google_tag_manager) {
      lastGroup ||= now;
      const isTapping = now - lastTap < GAP_MS && now - lastGroup < LONGEST_GAP_MS;
      if (now - lastGroup < GAP_MS || isTapping) return;
      const event = groups.shift();
      if (event) pushDataLayer({ event });
      lastGroup = now;
    }
    if (groups.length && (window.google_tag_manager || now - begin < GIVE_UP_MS)) return;
    clearInterval(timer);
    taps.forEach((type) => window.removeEventListener(type, onTap, { capture: true }));
  }, TICK_MS);
}
