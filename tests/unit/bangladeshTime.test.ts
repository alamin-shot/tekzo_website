import { describe, expect, it } from "vitest";
import { formatDealDay, formatDealEnd, parseBdTime, shortTimeLeft, splitTime } from "@/helpers/bangladeshTime";

describe("parseBdTime", () => {
  it("reads a POS date as Bangladesh time, whatever the device's time zone", () => {
    expect(parseBdTime("2026-12-31 01:47:00")).toBe(Date.UTC(2026, 11, 30, 19, 47));
    expect(parseBdTime("2026-12-31T01:47")).toBe(Date.UTC(2026, 11, 30, 19, 47));
    expect(parseBdTime("2026-12-31")).toBe(Date.UTC(2026, 11, 30, 18, 0));
  });

  it("keeps a time zone the API did send", () => {
    expect(parseBdTime("2026-12-24T12:17:23.000000Z")).toBe(Date.UTC(2026, 11, 24, 12, 17, 23));
  });

  it("gives null when there is no usable date", () => {
    for (const value of [null, undefined, "", "soon", {}, "2026-13-45 99:99:99"]) expect(parseBdTime(value)).toBeNull();
  });
});

describe("deal dates and time left", () => {
  const end = Date.UTC(2026, 11, 30, 19, 47);

  it("writes the Bangladesh day and hour", () => {
    expect(formatDealEnd(end)).toBe("Thu 31 Dec, 1:47 AM");
    expect(formatDealDay(end)).toBe("31 Dec");
  });

  it("splits seconds into units and never goes below zero", () => {
    expect(splitTime(6 * 86400 + 7 * 3600 + 21 * 60 + 39)).toEqual({ days: 6, hours: 7, mins: 21, secs: 39 });
    expect(splitTime(-5)).toEqual({ days: 0, hours: 0, mins: 0, secs: 0 });
  });

  it("shortens the time left to its two largest units", () => {
    expect(shortTimeLeft(6 * 86400 + 7 * 3600)).toBe("6d 7h left");
    expect(shortTimeLeft(7 * 3600 + 21 * 60)).toBe("7h 21m left");
    expect(shortTimeLeft(65)).toBe("1m 5s left");
  });
});
