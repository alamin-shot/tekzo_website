import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isReadRequest, withReadTimeout } from "@/lib/http/readTimeout";

describe("withReadTimeout", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("passes the answer on and leaves no timer behind", async () => {
    await expect(withReadTimeout(Promise.resolve("ok"), 100)).resolves.toBe("ok");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("passes the original error on", async () => {
    await expect(withReadTimeout(Promise.reject(new Error("down")), 100)).rejects.toThrow("down");
  });

  it("gives up with status 504, never 404, so a slow API can't remove a page", async () => {
    const result = expect(withReadTimeout(new Promise(() => {}), 100)).rejects.toMatchObject({ name: "TimeoutError", status: 504 });
    await vi.advanceTimersByTimeAsync(100);
    await result;
  });
});

describe("isReadRequest", () => {
  it.each([undefined, "GET", "get", "HEAD"])("%s only reads", (method) => expect(isReadRequest(method)).toBe(true));
  it.each(["POST", "put", "PATCH", "DELETE"])("%s writes", (method) => expect(isReadRequest(method)).toBe(false));
});
