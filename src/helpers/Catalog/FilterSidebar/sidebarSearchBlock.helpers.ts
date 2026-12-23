import { optionItems } from "@/helpers/Catalog/catalogFilters";

/** Quick-tap search suggestions: category names first, then brands. */
export function suggestionsOf(categories: unknown, brands: unknown): string[] {
  const names = [...optionItems(categories), ...optionItems(brands)].map((o) => o.name);
  return Array.from(new Set(names)).slice(0, 5);
}
