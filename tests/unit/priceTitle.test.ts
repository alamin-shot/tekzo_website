import { describe, expect, it } from "vitest";
import { hasPrice, priceTitle } from "@/lib/seo/priceTitle";

describe("titles with 'Price in Bangladesh'", () => {
  it.each([
    ["Samsung Galaxy Phones Price in Bangladesh", "Galaxy", "Samsung Galaxy Phones Price in Bangladesh"],
    ["VOLTME Hypercore 10K price in bangladesh", "Hypercore", "VOLTME Hypercore 10K price in bangladesh"],
    ["Apple iPhone 15 Pro Pre-owned Price in BD | Verified", "iPhone 15 Pro", "Apple iPhone 15 Pro Pre-owned Price in BD | Verified"],
    ["Laptops in Bangladesh", "Laptop", "Laptops Price in Bangladesh"],
    ["Wall Chargers Online in Bangladesh – Fast & Reliable", "Wall Charger", "Wall Chargers Price in Bangladesh – Fast & Reliable"],
    ["Apple iPads Collection in Bangladesh", "iPad", "Apple iPads Price in Bangladesh"],
    ["iPhone Bangladesh - Apple", "iPhone", "iPhone Price in Bangladesh"],
    ["Nothing Bangladesh - Make Tech Fun Again", "Nothing Products", "Nothing Products Price in Bangladesh"],
    ["Buy Chargers in Bangladesh", "Charger", "Charger Price in Bangladesh"],
    ["Miyako PTC-2068 Room Heater - 2000W", "Miyako", "Miyako PTC-2068 Room Heater - 2000W Price in Bangladesh"],
    ["VOLTME Cazo Speedo 57W Lightning Car Charger – Fast PD 3.0 Charging", "Cazo", "VOLTME Cazo Speedo 57W Lightning Car Charger Price in Bangladesh"],
    [undefined, "Desk Fan", "Desk Fan Price in Bangladesh"],
  ])("%s", (title, name, expected) => expect(priceTitle(title, name)).toBe(expected));

  it("needs a price on the page", () => {
    expect(hasPrice([{ final_price: 0 }, { final_price: "250.00" }])).toBe(true);
    expect([hasPrice([]), hasPrice(undefined), hasPrice([{ final_price: null }])]).toEqual([false, false, false]);
  });
});
