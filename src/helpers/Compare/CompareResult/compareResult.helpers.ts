import { findIndexList, rec, isList, fieldsOf } from "@/lib/json";
import type {
  CompareGroupedSpec,
  CompareSpecSection,
  CompareSpecSide,
} from "@/types/props/checkout";
import { formatNumber } from "@/lib/formatNumber";

// `list?.some(fn)` for an API value (a non-list throws, as before)
export const someOpt = (list: unknown, fn: (item: unknown) => unknown): boolean | undefined =>
  list === null || list === undefined ? undefined : findIndexList(list, fn) !== -1;

/* ─── price helper ────────────────────────────────────────────────────────── */

export const fmt = (amount: unknown) => {
  if (amount === undefined || amount === null || amount === "") return "—";
  if (typeof amount === "number") return `৳ ${formatNumber(amount)}`;
  if (!Number.isNaN(Number(amount)))
    return `৳ ${formatNumber(Number(amount))}`;
  return "—";
};

/* ─── safe image src ──────────────────────────────────────────────────────── */

export const safeImg = (src: unknown) =>
  typeof src === "string" && src.startsWith("http") ? src : "/placeholder.jpg";

/* ─── build merged spec groups ────────────────────────────────────────────── */

export const buildGroupedSpecs = (p1: unknown, p2: unknown): CompareGroupedSpec[] => {
  const sectionMap = new Map<unknown, CompareSpecSection>();

  const add = (product: unknown, side: CompareSpecSide) => {
    const specifications = rec(product)?.specifications;
    if (!isList(specifications)) return;
    specifications.forEach((section) => {
      const sec = fieldsOf(section);
      const sName = sec.name || "General";
      if (!sectionMap.has(sName))
        sectionMap.set(sName, {
          id: sec.id,
          name: sName,
          specMap: new Map(),
        });
      const entry = sectionMap.get(sName);
      if (!entry) return;
      const groupValues = sec.group_values || [];
      if (!isList(groupValues)) throw new TypeError("(section.group_values || []).forEach is not a function");
      groupValues.forEach((item) => {
        const it = fieldsOf(item);
        const key = it.name || "Detail";
        if (!entry.specMap.has(key))
          entry.specMap.set(key, {
            id: it.id,
            name: key,
            left: "—",
            right: "—",
          });
        const val = it.details || it.value || it.description || "—";
        const row = entry.specMap.get(key);
        if (row) row[side] = val || "—";
      });
    });
  };

  add(p1, "left");
  add(p2, "right");

  return Array.from(sectionMap.values()).map((s) => ({
    id: s.id,
    name: s.name,
    rows: Array.from(s.specMap.values()),
  }));
};
