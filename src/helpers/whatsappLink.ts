import { rec } from "@/lib/json";

/** A chat with the shop's number (the one behind the WhatsApp button), or null when the settings have none. */
export function whatsappLink(companySetting: unknown, message: string): string | null {
  const number = String(rec(companySetting)?.primary_phone_number ?? "").replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}
