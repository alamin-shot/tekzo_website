import { PanelLeftOpen, Sparkles, PanelLeftClose } from "lucide-react";
import type { useAffiliateSidebar } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebar";

type TekzoPartnerHubSectionProps = Pick<
  ReturnType<typeof useAffiliateSidebar>,
  | "isLight" | "isSidebarCollapsed" | "toggleSidebar"
>;

export default function TekzoPartnerHubSection({ isLight, isSidebarCollapsed, toggleSidebar }: TekzoPartnerHubSectionProps) {
  return (
    <div
      className={`h-[60px] shrink-0 flex items-center border-b ${isLight ? "border-slate-200 bg-white" : "border-white/10 bg-[#0c1424]"} ${isSidebarCollapsed ? "justify-center px-2" : "justify-between px-3.5"}`}
    >
      {isSidebarCollapsed ? (
        /* Expand layout icon (like ChatGPT mini sidebar toggle) */
        <button
          type="button"
          onClick={toggleSidebar}
          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-xs group ${
              isLight
                ? "bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-600 border border-slate-200 hover:border-sky-300"
                : "bg-white/[0.04] hover:bg-sky-500/15 text-sky-400 hover:text-sky-300 border border-white/10 hover:border-sky-500/30"
            }`}
          title="Expand sidebar"
          aria-label="Expand sidebar"
        >
          <PanelLeftOpen className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>
      ) : (
        <>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-tr from-[#007AFF] via-[#5856D6] to-[#AF52DE] flex items-center justify-center text-white shadow-md shadow-blue-500/25 shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <span className={`font-extrabold text-xs tracking-tight block leading-tight truncate ${isLight ? "text-slate-900" : "text-white"}`}>Tekzo Partner Hub</span>
              <span className={`text-[10px] font-semibold truncate block ${isLight ? "text-sky-600" : "text-sky-400"}`}>Affiliate Ecosystem</span>
            </div>
          </div>

          {/* Layout collapse icon (ChatGPT style, positioned on the other side like a close button) */}
          <button
            type="button"
            onClick={toggleSidebar}
            className={`p-1.5 rounded-lg transition-all cursor-pointer shadow-xs shrink-0 ${
                isLight
                  ? "text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200"
                  : "text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10"
              }`}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
}
