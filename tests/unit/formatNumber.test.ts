import { describe, expect, it } from "vitest";
import { formatNumber } from "@/lib/formatNumber";

describe("formatNumber", () => {
  it("gives exactly what toLocaleString(\"en-US\") gives", () => {
    const values = [0, -0, 1, 12, 999, 1000, 9500, 60000, 176938, 1234567, -1500, -999, 0.5, 1234.5, 1234.5678, 99999.995, 1e15, 9007199254740991, 1e21, NaN, Infinity, -Infinity];
    for (let i = 0; i < 2000; i++) values.push(Math.round((Math.random() - 0.3) * 10 ** (i % 13)), (Math.random() - 0.5) * 10 ** (i % 9));
    for (const value of values) expect(formatNumber(value)).toBe(value.toLocaleString("en-US"));
  });
});
