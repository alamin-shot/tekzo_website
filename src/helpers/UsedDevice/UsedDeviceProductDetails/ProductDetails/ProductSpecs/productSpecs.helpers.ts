import { fieldsOf } from "@/lib/json";

// `section.name` / `item.id` — throw for a null entry, as before.
export const nameKey = (section: unknown): string => String(fieldsOf(section).name);
