import { requireString, fieldsOf, rec, findList, lengthStrict } from "@/lib/json";

// `x.name` as a string (`.toLowerCase` / `.includes` / `.match` on a non-string threw; kept)
export const nameOf = (item: unknown): string => requireString(fieldsOf(item).name);

// `list.find((c) => c.id === parseInt(id))?.name` (parseInt stringifies its argument)
export const nameById = (list: unknown, id: unknown): unknown =>
  rec(findList(list, (c) => fieldsOf(c).id === parseInt(String(id))))?.name;

// `list.length > 0` (throws for a missing list; `>` converts to a number)
export const hasItems = (list: unknown): boolean => Number(lengthStrict(list)) > 0;

// mouse targets are DOM nodes; `contains(null)` is false
export const asNode = (target: EventTarget | null): Node | null => (target instanceof Node ? target : null);
