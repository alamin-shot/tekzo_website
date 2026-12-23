import type { AddressType } from "@/types/address";

export const strOf = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");

export const takenMessage = (key: AddressType): string => `You already have a${key === "office" ? "n Office" : " Home"} address`;
