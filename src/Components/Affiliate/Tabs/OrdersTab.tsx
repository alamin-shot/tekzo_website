"use client";
import type { AffiliateOrder } from "@/types/affiliate";

import React, { useState, useMemo } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Search,
  Filter,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  Tag,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  ExternalLink,
} from "lucide-react";

export default function OrdersTab() {
  const { orders, theme } = useAffiliate();
  const isLight = theme === "light";

  // Search, Filter & Sort States
  const [searchTerm, setSearchTerm] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [commissionStatusFilter, setCommissionStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Selected order for Detail Modal
  const [selectedOrder, setSelectedOrder] = useState<AffiliateOrder | null>(null);

  // Filter & Sort Logic
  const filteredOrders = useMemo(() => {
    let list = [...orders];

    // Search query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerCity.toLowerCase().includes(q) ||
          o.referralSource.toLowerCase().includes(q)
      );
    }

    // Order status filter
    if (orderStatusFilter !== "all") {
      list = list.filter((o) => o.status.toLowerCase() === orderStatusFilter.toLowerCase());
    }

    // Commission status filter
    if (commissionStatusFilter !== "all") {
      list = list.filter(
        (o) => o.commissionStatus.toLowerCase() === commissionStatusFilter.toLowerCase()
      );
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "amount-desc") return b.orderValue - a.orderValue;
      if (sortBy === "amount-asc") return a.orderValue - b.orderValue;
      if (sortBy === "commission-desc") return b.commission - a.commission;
      return 0;
    });

    return list;
  }, [orders, searchTerm, orderStatusFilter, commissionStatusFilter, sortBy]);

  const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, currentPage, pageSize]);

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & SEARCH / FILTER CONTROLS */}
      <div className={`rounded-3xl border p-5 sm:p-6 transition-all space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className={`text-xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Referred Customer Orders
            </h2>
            <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Showing {filteredOrders.length} customer purchases attributed to your links & coupons
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-3 py-1.5 rounded-xl border text-xs focus:outline-none cursor-pointer transition ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200/70 border-slate-200 text-slate-800 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
              }`}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Value</option>
              <option value="commission-desc">Highest Commission</option>
            </select>
          </div>
        </div>

        {/* Search and Segmented Filters */}
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by order ID, product, customer name, or coupon..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs transition ${
                  isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                Clear
              </button>
            )}
          </div>

          {/* Commission Status Pills */}
          <div className={`p-1 rounded-xl border flex flex-wrap items-center gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
            {["all", "Approved", "Pending Clearance", "Disbursed"].map((status) => {
              const isActive = commissionStatusFilter.toLowerCase() === status.toLowerCase();
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setCommissionStatusFilter(status);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                    isActive
                      ? isLight
                        ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                        : "bg-white/[0.12] text-white font-bold shadow-xs border border-white/10"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                        : "text-dash-text-muted hover:text-dash-text-primary hover:bg-white/[0.04]"
                  }`}
                >
                  {status === "all" ? "All Status" : status}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. ORDERS TABLE & CARDS */}
      <div className={`rounded-3xl border overflow-hidden transition-all ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b uppercase text-[10px] font-extrabold tracking-wider ${
                isLight ? "bg-slate-50/80 border-slate-200 text-slate-500" : "bg-dash-surface/50 border-dash-border text-dash-text-muted"
              }`}>
                <th className="py-3.5 pl-6">Order ID & Date</th>
                <th className="py-3.5 px-4">Item Details</th>
                <th className="py-3.5 px-4">Attribution Source</th>
                <th className="py-3.5 px-4 text-right">Order Value</th>
                <th className="py-3.5 px-4 text-right">Commission</th>
                <th className="py-3.5 px-4 text-center">Commission Status</th>
                <th className="py-3.5 pr-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
              {paginatedOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className={`py-12 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    No orders found matching your search and filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order) => {
                  const isApproved = order.commissionStatus === "Approved";
                  const isDisbursed = order.commissionStatus === "Disbursed";
                  const isPending = order.commissionStatus === "Pending Clearance";

                  return (
                    <tr key={order.id} className={`transition group ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/60"}`}>
                      <td className="py-4 pl-6">
                        <span className={`font-mono font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                          {order.id}
                        </span>
                        <span className={`text-[11px] block mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                          {order.formattedDate}
                        </span>
                      </td>

                      <td className="py-4 px-4 max-w-[240px]">
                        <span className={`font-medium block truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                          {order.product}
                        </span>
                        <span className={`text-[10px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                          {order.customerName} ({order.customerCity})
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${
                          isLight
                            ? "bg-slate-100 border-slate-200 text-slate-700"
                            : "bg-dash-surface border-dash-border text-dash-text-secondary"
                        }`}>
                          <Tag className={`w-3 h-3 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                          <span>{order.referralSource}</span>
                        </span>
                      </td>

                      <td className={`py-4 px-4 text-right font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        ৳{Number(order.orderValue).toLocaleString()}
                      </td>

                      <td className="py-4 px-4 text-right">
                        <span className={`font-bold block ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
                          +৳{Number(order.commission).toLocaleString()}
                        </span>
                        <span className={`text-[10px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                          ({order.commissionRate})
                        </span>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            isApproved
                              ? isLight
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : isDisbursed
                                ? isLight
                                  ? "bg-sky-50 text-sky-700 border border-sky-200"
                                  : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                                : isLight
                                  ? "bg-amber-50 text-amber-700 border border-amber-200"
                                  : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                          }`}
                        >
                          {order.commissionStatus}
                        </span>
                      </td>

                      <td className="py-4 pr-6 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className={`p-1.5 rounded-xl border transition cursor-pointer ${
                            isLight
                              ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900"
                              : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                          }`}
                          title="View order breakdown"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className={`p-4 border-t flex items-center justify-between text-xs ${
          isLight ? "bg-slate-50/70 border-slate-200 text-slate-600" : "bg-dash-surface/30 border-dash-border text-dash-text-muted"
        }`}>
          <span>
            Page {currentPage} of {totalPages} ({filteredOrders.length} total orders)
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className={`p-1.5 rounded-xl border disabled:opacity-30 transition cursor-pointer ${
                isLight
                  ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                  : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className={`p-1.5 rounded-xl border disabled:opacity-30 transition cursor-pointer ${
                isLight
                  ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                  : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. ORDER DETAIL MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          />

          <div className={`relative w-full max-w-lg rounded-3xl border p-6 shadow-2xl z-10 space-y-4 ${
            isLight ? "bg-white border-slate-200 text-slate-900" : "bg-dash-card border-dash-border text-white"
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-100" : "border-dash-border"
            }`}>
              <div>
                <span className={`text-[10px] font-extrabold uppercase tracking-wider ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
                  Order Breakdown
                </span>
                <h3 className={`text-base font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {selectedOrder.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className={`p-1.5 rounded-xl border transition ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900"
                    : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className={`flex justify-between p-3 rounded-2xl border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
                <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Customer & Location:</span>
                <span className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {selectedOrder.customerName} ({selectedOrder.customerCity})
                </span>
              </div>

              <div className={`flex justify-between p-3 rounded-2xl border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
                <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Attributed Product:</span>
                <span className={`font-semibold text-right max-w-[260px] truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {selectedOrder.product}
                </span>
              </div>

              <div className={`flex justify-between p-3 rounded-2xl border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
                <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Referral Method:</span>
                <span className={`font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                  {selectedOrder.referralSource}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-2xl border ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                }`}>
                  <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    Order Total:
                  </span>
                  <strong className={`text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    ৳{Number(selectedOrder.orderValue).toLocaleString()}
                  </strong>
                </div>

                <div className={`p-3 rounded-2xl border ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                }`}>
                  <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    Commission ({selectedOrder.commissionRate}):
                  </span>
                  <strong className={`text-sm font-black ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
                    +৳{Number(selectedOrder.commission).toLocaleString()}
                  </strong>
                </div>
              </div>

              <div className={`p-3 rounded-2xl border flex items-center justify-between ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
                <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Clearance Status:</span>
                <span className={`font-bold ${
                  selectedOrder.commissionStatus === "Approved"
                    ? isLight ? "text-emerald-700" : "text-emerald-400"
                    : selectedOrder.commissionStatus === "Disbursed"
                      ? isLight ? "text-sky-700" : "text-sky-400"
                      : isLight ? "text-amber-700" : "text-amber-400"
                }`}>
                  {selectedOrder.commissionStatus}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className={`w-full py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
                  : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
            >
              Close Breakdown
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
