import type { CompareOverviewField } from "@/types/props/checkout";
import { rec, fieldsOf } from "@/lib/json";
import { someOpt } from "@/Components/Compare/CompareResult/compareResult.helpers";

/* ─── overview field definitions (from ProductDetails API) ───────────────── */

export const OVERVIEW_FIELDS: CompareOverviewField[] = [
  { label: "Brand", get: (p) => rec(rec(p)?.brand)?.name || rec(p)?.brand_name || "—" },
  {
    label: "Category",
    get: (p) => rec(rec(p)?.category)?.name || rec(p)?.category_name || "—",
  },
  { label: "Warranty", get: (p) => rec(p)?.warranty_text || "—" },
  {
    label: "Status",
    get: (p) => {
      if (rec(p)?.product_quantity !== undefined)
        return Number(fieldsOf(p).product_quantity) > 0 ? "In Stock" : "Out of Stock";
      const hasStock = someOpt(rec(p)?.variants,
        (v) => fieldsOf(v).stock === true || fieldsOf(v).stock === 1,
      );
      return hasStock ? "In Stock" : "Out of Stock";
    },
  },
];
