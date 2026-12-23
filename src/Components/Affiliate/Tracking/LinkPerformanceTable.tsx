"use client";
import type { LinkPerformanceTableProps } from "@/types/props/affiliate";

import {
  Sparkles
} from "lucide-react";
import { useLinkPerformanceTable } from "@/Components/Affiliate/Tracking/LinkPerformanceTable/hooks/useLinkPerformanceTable";
import FilterRow from "@/Components/Affiliate/Tracking/LinkPerformanceTable/FilterRow";
import TableContainer from "@/Components/Affiliate/Tracking/LinkPerformanceTable/TableContainer";

export default function LinkPerformanceTable({ onOpenCreateModal }: LinkPerformanceTableProps) {
  const linkPerformanceTable = useLinkPerformanceTable();
  const { isLight, filteredLinks } = linkPerformanceTable;

  return (
    <div className={`rounded-3xl border p-6 shadow-xs space-y-5 ${
      isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
    }`}>
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className={`text-base sm:text-lg font-black tracking-tight ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              Active Tracking Links & Campaign Performance
            </h3>
            <span className={`px-2.5 py-0.5 rounded-full border text-xs font-bold ${
              isLight ? "bg-slate-100 border-slate-200 text-sky-600" : "bg-dash-surface border-dash-border text-sky-400"
            }`}>
              {filteredLinks.length}
            </span>
          </div>
          <p className={`text-xs mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Monitor clicks, unique visitors, sales conversions, and individual commissions generated per referral URL
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreateModal}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>+ Create New Tracking Link</span>
        </button>
      </div>

      {/* Filter Row */}
      <FilterRow linkPerformanceTable={linkPerformanceTable} />

      {/* Table Container */}
      <TableContainer linkPerformanceTable={linkPerformanceTable} />
    </div>
  );
}
