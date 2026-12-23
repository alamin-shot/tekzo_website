import { lengthOf, requireString } from "@/lib/json";

// `name.length > 22 ? name.substring(0, 22) + "..." : name` — throws for a
// null/undefined name and for a long non-string, exactly as before.
export const shortName = (name: unknown): unknown => {
  if (name === null || name === undefined) throw new TypeError("Cannot read properties of undefined (reading 'length')");
  return Number(lengthOf(name)) > 22 ? requireString(name).substring(0, 22) + "..." : name;
};
