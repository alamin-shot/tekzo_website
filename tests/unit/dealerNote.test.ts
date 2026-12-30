import { expect, it } from "vitest";
import { dealerNote } from "@/helpers/dealerNote";

it("calls TEKZO an authorised dealer for Voltme only", () => {
  expect(dealerNote("VOLTME")).toBe(" TEKZO is an authorised Voltme dealer.");
  expect([dealerNote("Anker"), dealerNote(undefined), dealerNote("")]).toEqual(["", "", ""]);
});
