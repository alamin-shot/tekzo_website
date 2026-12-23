import { describe, expect, it } from "vitest";
import { checkBdPhone } from "@/helpers/address";

describe("checkBdPhone", () => {
  it.each(["01712345678", "+8801712345678", "8801712345678", "01712-345 678"])("accepts %s", (phone) => {
    expect(checkBdPhone(phone)).toEqual({ ok: true, normalized: "01712345678" });
  });

  it.each(["", "0171234567", "01212345678", "+1 202 555 0100"])("rejects %j", (phone) => {
    expect(checkBdPhone(phone).ok).toBe(false);
  });
});
