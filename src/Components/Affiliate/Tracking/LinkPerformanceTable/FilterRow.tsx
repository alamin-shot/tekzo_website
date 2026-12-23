import { Search } from "lucide-react";
import type { useLinkPerformanceTable } from "@/Components/Affiliate/Tracking/LinkPerformanceTable/hooks/useLinkPerformanceTable";

interface FilterRowProps {
  linkPerformanceTable: ReturnType<typeof useLinkPerformanceTable>;
}

export default function FilterRow({ linkPerformanceTable }: FilterRowProps) {
  const {
    isLight, searchTerm, setSearchTerm, setSelectedType, selectedType, campaigns,
    selectedCampaign, setSelectedCampaign,
  } = linkPerformanceTable;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
      {/* Search */}
      <div className="relative flex-1 w-full">
        <Search className={`w-4 h-4 absolute left-3.5 top-2.5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search links by name, code, target, or campaign..."
          className={`w-full pl-10 pr-4 py-2 rounded-xl text-xs border focus:outline-none transition ${
              isLight
                ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
            }`}
        />
      </div>

      {/* Type Filter */}
      <div className={`flex items-center gap-1.5 p-1 border rounded-xl w-full sm:w-auto ${
          isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
        }`}>
        {[
          { id: "all", label: "All Types" },
          { id: "product", label: "Product Links" },
          { id: "general", label: "Store Pages" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedType(t.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                selectedType === t.id
                  ? "bg-sky-500 text-white shadow-xs"
                  : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-dash-text-secondary hover:text-dash-text-primary"
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Campaign Filter Dropdown */}
      {campaigns.length > 0 && (
        <select
          value={selectedCampaign}
          onChange={(e) => setSelectedCampaign(e.target.value)}
          className={`w-full sm:w-auto px-3 py-2 rounded-xl text-xs border focus:outline-none transition cursor-pointer ${
              isLight
                ? "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
            }`}
        >
          <option value="all">All Campaigns ({campaigns.length})</option>
          {campaigns.map((c) => (
            <option key={c} value={c}>
              Campaign: {c}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
