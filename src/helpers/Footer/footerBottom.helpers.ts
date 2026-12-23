import { str } from "@/lib/render";

// `companySetting?.x || "/"` for a link prop (non-string values become "/").
export const linkOr = (value: unknown, fallback: string): string => (value ? (str(value) ?? fallback) : fallback);
