import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/services/routes/clientFetch.route";
import { READ_TIMEOUT_MS } from "@/lib/http/readTimeout";

const session = vi.hoisted(() => ({ token: undefined as string | undefined }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => (session.token ? { value: session.token } : undefined) }),
}));

const call = (endpoint: string, method = "POST", body: unknown = null) =>
  POST(new NextRequest("http://shop.test/api/client-fetch", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ endpoint, method, body }),
  }));
const ORDER = "/customer/checkouts";

describe("/api/client-fetch", () => {
  beforeEach(() => {
    session.token = "customer-token";
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => void vi.useRealTimers());

  it("refuses guests, except on the guest endpoints", async () => {
    session.token = undefined;
    const api = vi.fn(async () => Response.json({ data: 1 }));
    vi.stubGlobal("fetch", api);
    expect((await call("/customer/orders", "GET")).status).toBe(401);
    expect(api).not.toHaveBeenCalled();
    expect((await call("/customer/gust-buy-now")).status).toBe(200);
  });

  it("passes the API's own status and message through", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ message: "Out of stock" }, { status: 422 })));
    const response = await call(ORDER);
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({ message: "Out of stock" });
  });

  it("turns an HTML error page into a clear message", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>Bad gateway</html>", { status: 502 })));
    const response = await call(ORDER);
    expect(response.status).toBe(502);
    expect((await response.json()).message).toMatch(/check before trying again/);
  });

  it("gives up on a slow read, but always waits for an order", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    let orderSettled = false;
    void call(ORDER).finally(() => { orderSettled = true; });
    const read = call("/customer/orders", "GET");
    await vi.advanceTimersByTimeAsync(READ_TIMEOUT_MS * 3);
    expect((await read).status).toBe(504);
    expect(orderSettled).toBe(false);
  });
});
