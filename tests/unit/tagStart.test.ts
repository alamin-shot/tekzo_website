import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let win: EventTarget & { dataLayer?: { event: string }[]; google_tag_manager?: unknown };
let doc: EventTarget & { readyState: string; visibilityState: string };
const load = () => import("@/tracking/tagStart");
const events = () => (win.dataLayer ?? []).map((entry) => entry.event);

beforeEach(() => {
  vi.useFakeTimers();
  vi.resetModules();
  win = new EventTarget() as typeof win;
  doc = Object.assign(new EventTarget(), { readyState: "complete", visibilityState: "visible" });
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", doc);
  vi.stubGlobal("requestIdleCallback", (run: () => void) => setTimeout(run, 10));
  vi.stubGlobal("requestAnimationFrame", (run: () => void) => setTimeout(run, 16));
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("when the tags start", () => {
  it("waits 6 seconds and a quiet moment, and starts once", async () => {
    const { whenPageIsQuiet, haveTagsStarted } = await load();
    const start = vi.fn();
    whenPageIsQuiet(false, start);
    vi.advanceTimersByTime(5_900);
    expect(start).not.toHaveBeenCalled();
    expect(haveTagsStarted()).toBe(false);
    vi.advanceTimersByTime(20_000);
    expect(start).toHaveBeenCalledTimes(1);
    expect(haveTagsStarted()).toBe(true);
  });
  it("starts right away after an order", async () => {
    const start = vi.fn();
    (await load()).whenPageIsQuiet(true, start);
    vi.advanceTimersByTime(50);
    expect(start).toHaveBeenCalledTimes(1);
  });
  it("starts after 15 seconds when the page never finishes loading", async () => {
    doc.readyState = "loading";
    const start = vi.fn();
    (await load()).whenPageIsQuiet(false, start);
    vi.advanceTimersByTime(14_900);
    expect(start).not.toHaveBeenCalled();
    vi.advanceTimersByTime(200);
    expect(start).toHaveBeenCalledTimes(1);
  });
  it("never starts once cancelled, at any moment", async () => {
    const { whenPageIsQuiet } = await load();
    for (const moment of [0, 3_000, 6_005, 6_010]) {
      const start = vi.fn();
      const cancel = whenPageIsQuiet(false, start);
      vi.advanceTimersByTime(moment);
      cancel();
      vi.advanceTimersByTime(20_000);
      expect(start).not.toHaveBeenCalled();
    }
  });
});

describe("the tag groups", () => {
  it("come one by one after the tag manager, and only once per page", async () => {
    const { announceTagGroups } = await load();
    announceTagGroups(false);
    announceTagGroups(false);
    vi.advanceTimersByTime(3_000);
    expect(events()).toEqual([]);
    win.google_tag_manager = {};
    vi.advanceTimersByTime(1_500);
    expect(events()).toEqual(["tags_meta"]);
    vi.advanceTimersByTime(5_000);
    expect(events()).toEqual(["tags_meta", "tags_tiktok", "tags_clarity"]);
  });
  it("wait for a pause in tapping, but not for ever", async () => {
    win.google_tag_manager = {};
    (await load()).announceTagGroups(false);
    const tapFor = (ms: number) => { for (let at = 0; at < ms; at += 200) { win.dispatchEvent(new Event("pointerdown")); vi.advanceTimersByTime(200); } };
    tapFor(4_000);
    expect(events()).toEqual([]);
    tapFor(2_000);
    expect(events()).toEqual(["tags_meta"]);
  });
  it("come together after an order", async () => {
    (await load()).announceTagGroups(true);
    expect(events()).toEqual(["tags_meta", "tags_tiktok", "tags_clarity"]);
  });
  it("give up when the tag manager is blocked", async () => {
    (await load()).announceTagGroups(false);
    vi.advanceTimersByTime(31_000);
    expect(events()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });
});
