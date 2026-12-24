import { beforeEach, describe, expect, it, vi } from "vitest";

// A page just big enough for the tracking helpers: paints happen when the test says so.
let paints: (() => void)[];
let page: EventTarget & { visibilityState: string; documentElement: EventTarget; body: EventTarget };
let win: EventTarget & { location: { origin: string }; dataLayer?: unknown[]; google_tag_manager?: unknown };
const paint = async () => {
  paints.splice(0).forEach((run) => run());
  await new Promise((resolve) => setTimeout(resolve, 5));
};

beforeEach(() => {
  vi.resetModules();
  paints = [];
  page = Object.assign(new EventTarget(), { visibilityState: "visible", documentElement: new EventTarget(), body: new EventTarget() });
  win = Object.assign(new EventTarget(), { location: { origin: "https://shop.test" } });
  vi.stubGlobal("document", page);
  vi.stubGlobal("window", win);
  vi.stubGlobal("requestAnimationFrame", (run: () => void) => paints.push(run));
  vi.stubGlobal("reportError", vi.fn());
});

describe("pushDataLayer", () => {
  it("stores at once before the tag manager has loaded, and after the paint once it has", async () => {
    const { pushDataLayer } = await import("@/tracking/dataLayer");
    pushDataLayer({ event: "gtm_idle" });
    expect(win.dataLayer).toHaveLength(1);
    win.google_tag_manager = {};
    pushDataLayer({ event: "gtm_idle" });
    expect(win.dataLayer).toHaveLength(1);
    await paint();
    expect(win.dataLayer).toHaveLength(2);
  });
  it("loses nothing when the page closes first, and keeps the order", async () => {
    const { afterPaint } = await import("@/tracking/afterPaint");
    const done: number[] = [];
    afterPaint(() => done.push(1));
    afterPaint(() => { throw new Error("a broken tag"); });
    afterPaint(() => done.push(2));
    win.dispatchEvent(new Event("pagehide"));
    expect(done).toEqual([1, 2]);
    await paint();
    expect(done).toEqual([1, 2]);
  });
});

describe("deferTagListeners", () => {
  it("recognises scripts from other websites only", async () => {
    const { isOutsideCaller } = await import("@/tracking/deferTagListeners");
    const own = "Error\n at x (https://shop.test/_next/static/a.js:1:2)";
    expect(isOutsideCaller(own, "https://shop.test")).toBe(false);
    expect(isOutsideCaller(`${own}\n at y (https://analytics.tiktok.com/i18n/main.js:1:2)`, "https://shop.test")).toBe(true);
  });
  it("runs a tag's listener after the paint with the full event, ours at once, and can remove both", async () => {
    const { deferTagListeners } = await import("@/tracking/deferTagListeners");
    deferTagListeners();
    const ours = vi.fn();
    const seen: unknown[] = [];
    const theirs = (event: Event) => seen.push([event.type, event.currentTarget === page, event.composedPath().length]);
    const stack = vi.spyOn(globalThis, "Error").mockImplementation(function () { return { stack: "at https://analytics.tiktok.com/main.js" } as Error; });
    page.addEventListener("click", theirs);
    stack.mockRestore();
    page.addEventListener("click", ours); // second: Node empties the event after the first listener, browsers after the last

    page.dispatchEvent(new Event("click"));
    expect(ours).toHaveBeenCalledTimes(1);
    expect(seen).toEqual([]);
    await paint();
    expect(seen).toEqual([["click", true, 1]]);

    page.removeEventListener("click", ours);
    page.removeEventListener("click", theirs);
    page.dispatchEvent(new Event("click"));
    await paint();
    expect(ours).toHaveBeenCalledTimes(1);
    expect(seen).toHaveLength(1);
  });
});
