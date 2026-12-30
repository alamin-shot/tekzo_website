/**
 * Battery health as shown to a customer. The API sends a number without a
 * percent sign ("88"), a text such as "n/a", or null; only a number gets a "%".
 */
export function batteryLabel(value: unknown): string | null {
  const text = value === null || value === undefined ? "" : String(value).trim();
  if (!text) return null;
  return Number.isFinite(Number(text)) ? `${text}%` : text;
}
