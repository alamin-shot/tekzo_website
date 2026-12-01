// Address-book helpers for the tekzo-api address contract (`type` + custom `label`,
// `recipient_name` / `recipient_phone`) and the order "Deliver to" recipient.
import type { AddressType, BdPhoneCheck, DeliveryRecipient } from "@/types/address";
import { rec } from "@/lib/json";

const text = (v: unknown): string => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");

/** `type` of a saved address; older payloads only had `label` ("home" / "office" / "others"). */
export function addressTypeOf(address: unknown): AddressType {
  const a = rec(address);
  const t = text(a?.type).toLowerCase();
  if (t === "home" || t === "office" || t === "other") return t;
  const legacy = text(a?.label).toLowerCase();
  if (legacy === "home" || legacy === "office") return legacy;
  return "other";
}

/** Display name: "Home", "Office", or the custom label of an `other` address. */
export function addressLabelOf(address: unknown): string {
  const type = addressTypeOf(address);
  if (type === "home") return "Home";
  if (type === "office") return "Office";
  const label = text(rec(address)?.label);
  return label && label.toLowerCase() !== "others" ? label : "Other";
}

/** First saved address of a slot type, if any. */
export function addressOfType(list: unknown, type: AddressType): unknown {
  return Array.isArray(list) ? list.find((a) => addressTypeOf(a) === type) : undefined;
}

/** Saved recipient on an address, or null when the customer receives it. */
export function addressRecipientOf(address: unknown): DeliveryRecipient | null {
  const a = rec(address);
  const name = text(a?.recipient_name);
  return name ? { name, phone: text(a?.recipient_phone) } : null;
}

/** The customer's own name / phone on an address (`contact`). */
export function addressContactOf(address: unknown): DeliveryRecipient | null {
  const c = rec(rec(address)?.contact);
  const name = text(c?.name);
  const phone = text(c?.phone);
  return name || phone ? { name, phone } : null;
}

/** Order recipient: `recipient: {name, phone}`, or flat `recipient_name` / `recipient_phone` on older orders. */
export function orderRecipientOf(order: unknown): DeliveryRecipient | null {
  const o = rec(order);
  const r = rec(o?.recipient);
  const name = text(r?.name) || text(o?.recipient_name);
  if (!name) return null;
  return { name, phone: text(r?.phone) || text(o?.recipient_phone) };
}

/** Bangladeshi mobile number: 01[3-9]XXXXXXXX, optionally prefixed with +88 / 88. */
export function checkBdPhone(raw: string): BdPhoneCheck {
  const digits = raw.replace(/\D/g, "");
  const local = digits.length === 13 && digits.startsWith("88") ? digits.slice(2) : digits;
  if (/^01[3-9]\d{8}$/.test(local)) return { ok: true, normalized: local };
  return { ok: false, error: "Enter a valid Bangladeshi mobile number (01XXXXXXXXX)." };
}
