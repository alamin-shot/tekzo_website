import { describe, expect, it } from "vitest";
import { homeCards } from "@/helpers/Home/homeCards.helpers";

describe("homeCards", () => {
  it("keeps only the fields a card shows", () => {
    const card = homeCards([{ id: 1, slug: "apple", name: "Apple", tagline: "x", primary_logo: "p.webp", logo: "l.webp" }], ["primary_logo", "logo"]);
    expect(card).toEqual([{ id: 1, slug: "apple", name: "Apple", logo: "p.webp" }]);
  });

  it("uses the next image field when the first is empty", () => {
    expect(homeCards([{ id: 1, logo: null, image: "i.webp" }], ["logo", "image"])).toEqual([{ id: 1, logo: "i.webp" }]);
  });

  it("returns anything that is not a list unchanged", () => {
    expect(homeCards(null, ["logo"])).toBeNull();
  });
});
