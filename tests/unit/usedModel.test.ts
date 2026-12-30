import { describe, expect, it, vi } from "vitest";
import { batteryLabel } from "@/helpers/batteryLabel";
import { modelStock, similarModels } from "@/helpers/PreownedDevice/usedModel.helpers";
import { getProduct } from "@/services/api/product";

describe("battery health", () => {
  it.each([["88", "88%"], [88, "88%"], ["n/a", "n/a"], [null, null], [undefined, null], ["", null], [" ", null]])("%o is shown as %o", (value, label) => {
    expect(batteryLabel(value)).toBe(label);
  });
});

describe("stock of a used model", () => {
  it("reads what the API counted", () => {
    expect(modelStock({ available_count: 2, lowest_price: 39000, recently_sold: [{ id: 1 }] })).toEqual({ availableCount: 2, lowestPrice: 39000, isSoldOut: false, recentlySold: [{ id: 1 }] });
    expect(modelStock({ available_count: 0, lowest_price: null, recently_sold: [] })).toEqual({ availableCount: 0, lowestPrice: null, isSoldOut: true, recentlySold: [] });
  });
  it("claims nothing for an answer cached before the API sent counts", () => {
    expect(modelStock({ preOwneds: [] })).toEqual({ availableCount: null, lowestPrice: null, isSoldOut: false, recentlySold: [] });
  });
});

describe("similar models", () => {
  const group = (slug: string, total_available = 1) => ({ product: { slug, name: slug }, total_available });
  it("puts the closest names first and leaves out the model itself", () => {
    const groups = [group("pixel-8a"), group("iphone-12"), group("iphone-15-pro"), group("iphone-15")];
    expect(similarModels(groups, "iphone-15").map(({ slug }) => slug)).toEqual(["iphone-15-pro", "iphone-12", "pixel-8a"]);
  });
  it("copes with a missing list", () => expect(similarModels(undefined, "iphone-15")).toEqual([]));
});

describe("a product that is gone", () => {
  const reply = (redirect_to: unknown) => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ message: "Product not found", data: { redirect_to } }), { status: 404 })));
  };
  it("redirects for good to the address the API names", async () => {
    reply("/used-device/iphone-15-pro");
    await expect(getProduct("iphone-15-pro")).rejects.toMatchObject({ digest: expect.stringMatching(/^NEXT_REDIRECT;.*;\/used-device\/iphone-15-pro;308;/) });
  });
  it.each([null, "https://evil.test/x", "//evil.test", ""])("stays a 404 for %o", async (target) => {
    reply(target);
    await expect(getProduct("gone")).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });
});
