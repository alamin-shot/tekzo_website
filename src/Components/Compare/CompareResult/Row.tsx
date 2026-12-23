import type { CompareRowProps } from "@/types/props/checkout";
import { nodeOf } from "@/lib/render";

/* ─── row component ───────────────────────────────────────────────────────── */

export const Row = ({ label, left, right }: CompareRowProps) => (
  <tr className="border-b border-gray-100 last:border-0">
    <td className="py-3 pr-6 text-xs font-semibold text-gray-400 align-top uppercase tracking-wider whitespace-nowrap w-[30%] hidden md:block">
      {nodeOf(label)}
    </td>
    <td className="py-3 pr-6 text-xs lg:text-sm text-gray-700 align-top leading-relaxed w-[35%]">
      {nodeOf(left || "—")}
    </td>
    <td className="py-3 text-xs lg:text-sm text-gray-700 align-top leading-relaxed w-[35%]">
      {nodeOf(right || "—")}
    </td>
  </tr>
);
