import { beforeEach, describe, expect, it, vi } from "vitest";
import { saveConsent } from "@/tracking/consent";
import { orderTracking, purchaseEventId, trackingFromCookies } from "@/tracking/orderTracking";

const stored = new Map<string, string>();
beforeEach(() => {
  vi.stubGlobal("localStorage", { getItem: (key: string) => stored.get(key) ?? null, setItem: (key: string, value: string) => stored.set(key, value) });
});

describe("tracking sent with an order", () => {
  it("reads the IDs from the cookies of the ad and analytics tags", () => {
    const cookies = "cart_note=1; _fbp=fb.1.1766480000000.123; _fbc=fb.1.1766480000000.AbC; _ttp=2abc; ttclid=E.C.P.x; _gcl_aw=GCL.1766480000.Cj0K-a_b.c; _ga=GA1.1.1234567890.1766480000; _ga_ABC123=GS1.1.1766481111.3.1.1766481200.0.0.0";
    expect(trackingFromCookies(cookies)).toEqual({
      fbp: "fb.1.1766480000000.123", fbc: "fb.1.1766480000000.AbC", ttp: "2abc", ttclid: "E.C.P.x",
      gclid: "Cj0K-a_b.c", ga_client_id: "1234567890.1766480000", ga_session_id: "1766481111",
    });
  });
  it("reads the newer Google session cookie, encoded or not", () => {
    expect(trackingFromCookies("_ga_ABC123=GS2.1.s1766482222$o1$g1$t1766482300$j60$l0$h0").ga_session_id).toBe("1766482222");
    expect(trackingFromCookies("_ga_ABC123=GS2.1.s1766482222%24o1%24g1").ga_session_id).toBe("1766482222");
  });
  it("leaves out what is missing or malformed", () => {
    for (const cookies of ["", "_ga=broken; _gcl_aw=x; _ga_ABC123=nonsense", "=; ;a"]) expect(JSON.stringify(trackingFromCookies(cookies))).toBe("{}");
    expect(trackingFromCookies("_fbp=100%").fbp).toBe("100%");
  });
  it("sends the IDs and the page address without its query, unless the visitor declined", () => {
    vi.stubGlobal("document", { cookie: "auth_note=secret; _fbp=f" });
    vi.stubGlobal("window", { location: { origin: "https://shop.test", pathname: "/checkout", search: "?phone=017" } });
    vi.stubGlobal("navigator", { userAgent: "Test Browser" });
    const sent = () => JSON.parse(JSON.stringify(orderTracking()));
    const ids = { fbp: "f", source_url: "https://shop.test/checkout", user_agent: "Test Browser" };
    expect(sent()).toEqual(ids); // no answer: never sent as a yes
    saveConsent("declined");
    expect(orderTracking()).toEqual({ consent: false });
    saveConsent("accepted");
    expect(sent()).toEqual({ consent: true, ...ids });
  });
  it("never stops an order", () => {
    vi.stubGlobal("document", { get cookie() { throw new Error("cookies are blocked"); } });
    saveConsent("accepted");
    expect(orderTracking()).toEqual({ consent: true });
  });
  it("names the sale the way the backend does", () => {
    expect(purchaseEventId("SI-1001")).toBe("purchase.SI-1001");
    expect(purchaseEventId(undefined)).toBeUndefined();
  });
});
