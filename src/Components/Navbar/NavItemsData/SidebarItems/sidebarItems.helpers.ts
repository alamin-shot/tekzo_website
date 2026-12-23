import { rec } from "@/lib/json";

// React key from `item?.id` (no throw for a null item here, as before).
export const keyOf = (item: unknown): string | undefined => {
  const id = rec(item)?.id;
  return id === undefined || id === null ? undefined : String(id);
};
