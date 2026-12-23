import type { SidebarSectionProps } from "@/types/props/catalogFilter";
import { ChevronDown } from "lucide-react";

/* ── Accordion section ── */
export function SidebarSection({ id, title, icon, open, onToggle, badge, children }: SidebarSectionProps) {
  return (
    <section className="border-b border-gray-100 last:border-b-0" aria-labelledby={`filter-${id}-title`}>
      <button
        type="button"
        id={`filter-${id}-title`}
        aria-expanded={open}
        aria-controls={`filter-${id}-body`}
        onClick={onToggle}
        className="w-full flex items-center gap-2.5 py-3.5 text-left cursor-pointer group"
      >
        <span className="w-7 h-7 rounded-lg bg-[#F4F6F8] text-gray-500 group-hover:text-[#0D7A6F] flex items-center justify-center shrink-0 transition-colors">{icon}</span>
        <span className="text-[13px] font-semibold text-gray-900">{title}</span>
        {badge ? <span className="ml-1 max-w-[120px] truncate text-[11px] font-medium text-[#0D7A6F] bg-[#0D7A6F]/[0.08] px-2 py-0.5 rounded-full">{badge}</span> : null}
        <ChevronDown size={16} className={`ml-auto shrink-0 text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {/* grid-rows 0fr → 1fr animates to the content's real height */}
      <div id={`filter-${id}-body`} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="pb-4 pt-0.5">{children}</div>
        </div>
      </div>
    </section>
  );
}
