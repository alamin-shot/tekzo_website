import { fieldsOf } from "@/lib/json";

// React key from `item.id`: throws for a null item (as `item.id` did); a
// missing id gives an undefined key, as before. React stringifies keys anyway.
export const keyOf = (item: unknown): string | undefined => {
  const id = fieldsOf(item).id;
  return id === undefined || id === null ? undefined : String(id);
};
