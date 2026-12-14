"use client";
import type { AffiliateLink } from "@/types/affiliate";
import type { LinkPerformanceTableProps } from "@/types/props/affiliate";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Link2,
  Copy,
  Check,
  ExternalLink,
  BarChart2,
  Filter,
  Search,
  CheckCircle2,
  PauseCircle,
  PlayCircle,
  Trash2,
  Package,
  Globe,
  Share2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function LinkPerformanceTable({ onOpenCreateModal }: LinkPerformanceTableProps) {
  const { links, toggleLinkStatus, deleteLink, copyToClipboard, tracking, theme } =
    useAffiliate();

  const isLight = theme === "light";
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all"); // "all" | "product" | "general"
  const [selectedCampaign, setSelectedCampaign] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Extract unique campaigns
  const campaigns = useMemo(() => {
    const set = new Set<string>();
    links.forEach((l) => {
      if (l.campaignName) set.add(l.campaignName);
    });
    return Array.from(set);
  }, [links]);

  // Filtered links
  const filteredLinks = useMemo(() => {
    return links.filter((l) => {
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.linkCode.toLowerCase().includes(q) ||
        l.targetPath.toLowerCase().includes(q) ||
        l.campaignName?.toLowerCase().includes(q);

      const matchesType =
        selectedType === "all" || l.destinationType === selectedType;

      const matchesCampaign =
        selectedCampaign === "all" || l.campaignName === selectedCampaign;

      return matchesSearch && matchesType && matchesCampaign;
    });
  }, [links, searchTerm, selectedType, selectedCampaign]);

  const handleCopyLink = async (link: AffiliateLink) => {
    const shortUrl = `https://www.tekzo.com.bd/go/${link.linkCode}`;
    const ok = await copyToClipboard(shortUrl, `Short link for "${link.title}"`);
    if (ok) {
      setCopiedId(link.id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  const getSourceBadge = (source: string) => {
    const s = (source || "").toLowerCase();
    switch (s) {
      case "youtube":
        return {
          bg: isLight ? "bg-red-50 text-red-700 border-red-200" : "bg-red-500/10 text-red-400 border-red-500/20",
          label: "YouTube",
        };
      case "facebook":
        return {
          bg: isLight ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-blue-500/10 text-blue-400 border-blue-500/20",
          label: "Facebook",
        };
      case "instagram":
        return {
          bg: isLight ? "bg-pink-50 text-pink-700 border-pink-200" : "bg-pink-500/10 text-pink-400 border-pink-500/20",
          label: "Instagram",
        };
      case "google":
        return {
          bg: isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
          label: "Google SEO",
        };
      case "telegram":
        return {
          bg: isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 text-sky-400 border-sky-500/20",
          label: "Telegram",
        };
      default:
        return {
          bg: isLight ? "bg-slate-100 text-slate-700 border-slate-200" : "bg-slate-500/10 text-slate-400 border-slate-500/20",
          label: source || "Direct",
        };
    }
  };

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

      {/* Table Container */}
      <div className={`overflow-x-auto rounded-2xl border ${
        isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-surface/40"
      }`}>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/80 text-dash-text-muted"
            }`}>
              <th className="py-3 px-4">Link & Destination</th>
              <th className="py-3 px-3">Traffic Source</th>
              <th className="py-3 px-3 text-right">Clicks / Unique</th>
              <th className="py-3 px-3 text-right">Orders / CR%</th>
              <th className="py-3 px-3 text-right">Sales / Commission</th>
              <th className="py-3 px-3 text-center">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/60"}`}>
            {filteredLinks.length === 0 ? (
              <tr>
                <td colSpan={7} className={`py-10 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  No tracking links match your search or filter criteria.
                </td>
              </tr>
            ) : (
              filteredLinks.map((link) => {
                const isCopied = copiedId === link.id;
                const sourceInfo = getSourceBadge(link.utmSource);
                const uniqueRatio =
                  link.totalClicks > 0
                    ? Math.round((link.uniqueVisitors / link.totalClicks) * 100)
                    : 0;

                return (
                  <tr
                    key={link.id}
                    className={`transition group ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-card-hover/40"}`}
                  >
                    {/* Link & Destination */}
                    <td className="py-3.5 px-4 min-w-[220px]">
                      <div className="flex items-start gap-2.5">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isLight ? "bg-sky-50 text-sky-600 border border-sky-200" : "bg-sky-500/10 text-sky-400"
                        }`}>
                          {link.destinationType === "product" ? (
                            <Package className="w-4 h-4" />
                          ) : (
                            <Globe className="w-4 h-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className={`font-bold truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                            {link.title}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md border ${
                              isLight ? "text-sky-700 bg-sky-50 border-sky-200" : "text-sky-400 bg-sky-500/10 border-sky-500/20"
                            }`}>
                              /go/{link.linkCode}
                            </span>
                            <span className={`text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                              {link.createdAt}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Source & Campaign */}
                    <td className="py-3.5 px-3 min-w-[130px]">
                      <div className="space-y-1">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-lg text-[10px] font-bold border ${sourceInfo.bg}`}
                        >
                          {sourceInfo.label}
                        </span>
                        {link.campaignName && (
                          <div className={`text-[10px] font-mono truncate ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                            #{link.campaignName}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Clicks & Unique Devices */}
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <div className={`font-mono font-bold text-xs ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        {link.totalClicks.toLocaleString()}
                      </div>
                      <div className={`text-[10px] flex items-center justify-end gap-1 mt-0.5 ${
                        isLight ? "text-slate-500" : "text-dash-text-muted"
                      }`}>
                        <span>{link.uniqueVisitors.toLocaleString()} unique</span>
                        <span className={isLight ? "text-purple-600 font-semibold" : "text-purple-400"}>({uniqueRatio}%)</span>
                      </div>
                    </td>

                    {/* Conversions & CR% */}
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <div className={`font-bold text-xs ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                        {link.ordersCount} {link.ordersCount === 1 ? "order" : "orders"}
                      </div>
                      <div className={`text-[10px] font-semibold mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                        CR: {link.conversionRate || "0.00%"}
                      </div>
                    </td>

                    {/* Sales & Commission */}
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <div className={`font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        ৳{link.totalCommission.toLocaleString()}
                      </div>
                      <div className={`text-[10px] mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                        Gross: ৳{link.totalSales.toLocaleString()}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleLinkStatus(link.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border transition cursor-pointer ${
                          link.status === "Active"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                              : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
                            : isLight
                              ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                              : "bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500/25"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        <span>{link.status}</span>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* 1-Click Copy Short Link */}
                        <button
                          type="button"
                          onClick={() => handleCopyLink(link)}
                          title="Copy short referral link"
                          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            isLight
                              ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                              : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                          }`}
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-sky-600" />
                          )}
                        </button>

                        {/* View Deep Analytics Route */}
                        <Link
                          href={`/affiliate-program/tracking/${link.id}`}
                          title="View detailed traffic & conversion analytics"
                          className={`px-2 py-1 rounded-lg border font-bold text-[10px] flex items-center gap-1 transition cursor-pointer ${
                            isLight
                              ? "bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100"
                              : "bg-sky-500/15 border-sky-500/30 hover:bg-sky-500/25 text-sky-400"
                          }`}
                        >
                          <BarChart2 className="w-3 h-3" />
                          <span>Stats</span>
                        </Link>

                        {/* Delete */}
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              confirm(
                                `Are you sure you want to delete tracking link "${link.title}"?`
                              )
                            ) {
                              deleteLink(link.id);
                            }
                          }}
                          title="Delete tracking link"
                          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            isLight
                              ? "bg-slate-100 border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-400 hover:text-rose-600"
                              : "bg-dash-surface border-dash-border hover:border-red-500/40 text-dash-text-muted hover:text-red-400"
                          }`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
