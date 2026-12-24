// Props for the shared chrome converted in P4: layouts, navbar, footer,
// popups, SEO JSON-LD, trackers and PreFetchLink. API payloads (company
// settings, categories, brands, products, users) stay `unknown` and are read
// through src/lib/json.ts / src/lib/render.ts guards.

export type * from "@/types/props/layout/layout";
export type * from "@/types/props/layout/expandableContent";
export type * from "@/types/props/layout/linkClickHandler";
export type * from "@/types/props/layout/deferredSection";
