import { describe, expect, it } from "vitest";
import { navKey } from "@/helpers/Navbar/NavShell/navKey";

describe("navKey", () => {
  it.each([
    ["/", "home"],
    ["/categories/laptop", "categories"],
    ["/brands", "brands"],
    ["/shop", "shop"],
    ["/shop/offer/eid", "offers"],
    ["/flash-sale", "offers"],
    ["/used-device/product/iphone-13", "marketplace"],
    ["/about-us", "discovery"],
    ["/checkout", "cart"],
    ["/dashboard/my-bag", "cart"],
    ["/dashboard/dashboard", "account"],
    ["/login/reset-password", "account"],
  ])("%s belongs to %s", (path, key) => {
    expect(navKey(path)).toBe(key);
  });

  it.each(["/policy/privacy", "/shopping", "/search"])("%s has no nav item", (path) => {
    expect(navKey(path)).toBeNull();
  });
});
