import { describe, expect, it } from "vitest";
import { reelPreview, usedPhonePreview, reelsTitle } from "@/helpers/Home/sectionPreview.helpers";

describe("the lists shown before the home sliders load", () => {
  it("names each used phone with what is known about it", () => {
    expect(usedPhonePreview([
      { id: 5, slug: "iphone-12", product_name: "iPhone 12", battery_health: "87", final_price: 29500 },
      { id: 6, slug: "pixel-8a", product_name: "Pixel 8A", battery_health: null, final_price: 31500 },
      { id: 7, product_name: "No page" },
    ])).toEqual([
      { href: "/used-device/product/iphone-12?preOwnedId=5", name: "Used iPhone 12", details: "Battery health 87% · ৳29,500" },
      { href: "/used-device/product/pixel-8a?preOwnedId=6", name: "Used Pixel 8A", details: "৳31,500" },
    ]);
  });
  it("names the product of each video", () => {
    expect(reelPreview([{ id: 1, product: { slug: "cable", product_name: "Cable", final_price: 700 } }, { id: 2, product: null }]))
      .toEqual([{ href: "/product/cable", name: "Cable", details: "৳700" }]);
  });
  it("copes with missing lists", () => expect([usedPhonePreview(null), reelPreview(undefined)]).toEqual([[], []]));
});

it("names the videos after their brand", () => {
  const reel = (name: string) => ({ product: { brand: { name } } });
  expect(reelsTitle([reel("Anker"), reel("Anker")])).toBe("Anker Products in Action");
  expect(reelsTitle([reel("Anker"), reel("Voltme")])).toBe("Our Products in Action");
  expect(reelsTitle(null)).toBe("Our Products in Action");
});
