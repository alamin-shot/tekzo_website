import type { CompareSectionBlockProps } from "@/types/props/checkout";
import { nodeOf } from "@/lib/render";

/* ─── section block ───────────────────────────────────────────────────────── */

export const SectionBlock = ({ title, p1Name, p2Name, children }: CompareSectionBlockProps) => (
  <div className="rounded-2xl overflow-hidden border border-gray-100">
    {/* title bar */}
    <div className="bg-[#fbfbfb] border-b-2 lg:border-b-3 border-[#e1ecea]  px-5 py-3.5 flex items-center *:w-[50%] md:*:w-[35%]">
      <span className="font-semibold text-sm lg:text-base text-gray-700 flex-1 hidden md:block">
        {nodeOf(title)}
      </span>
      {nodeOf(p1Name && (
        <>
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider w-[35%] truncate">
            {nodeOf(p1Name)}
          </span>
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider w-[35%] truncate">
            {nodeOf(p2Name)}
          </span>
        </>
      ))}
    </div>
    {/* rows */}
    <div className="px-5 bg-white">
      <table className="w-full border-collapse">
        <tbody>{children}</tbody>
      </table>
    </div>
  </div>
);
