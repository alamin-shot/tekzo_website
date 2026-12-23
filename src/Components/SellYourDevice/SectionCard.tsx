import type { SellSectionCardProps } from "@/types/props/product";

export const SectionCard = ({ title, icon, children }: SellSectionCardProps) => (
  <div className="bg-white dark:bg-[#0f182c] rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 overflow-hidden">
    <div className="px-5 py-4 border-b border-gray-100 dark:border-white/5 flex items-center gap-2.5 bg-slate-50/50 dark:bg-white/[0.01]">
      <span className="text-lg">{icon}</span>
      <h2 className="font-semibold text-gray-800 dark:text-white text-sm">{title}</h2>
    </div>
    <div className="p-5">{children}</div>
  </div>
);
