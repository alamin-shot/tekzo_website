"use client";
import type { FormEvent } from "react";
import type { WithdrawModalProps } from "@/types/props/affiliate";

import React, { useState, useMemo, useEffect } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Sparkles,
  RotateCcw,
  Search,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  CreditCard,
} from "lucide-react";

export default function TransactionsTab({
  showWithdrawModal: propShowWithdrawModal,
  setShowWithdrawModal: propSetShowWithdrawModal,
}: WithdrawModalProps = {}) {
  const [internalModal, setInternalModal] = useState(false);
  const showWithdrawModal =
    propShowWithdrawModal !== undefined ? propShowWithdrawModal : internalModal;
  const setShowWithdrawModal = propSetShowWithdrawModal || setInternalModal;

  const {
    transactions,
    paymentMethods,
    derivedStats,
    requestWithdrawal,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("withdraw") === "true") {
        setShowWithdrawModal(true);
      }
    }
  }, [setShowWithdrawModal]);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Withdrawal Modal State
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    paymentMethods.find((p) => p.isDefault)?.id || paymentMethods[0]?.id || ""
  );
  const [withdrawNote, setWithdrawNote] = useState("");
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [modalError, setModalError] = useState("");

  // Filter & Sort Logic
  const filteredTransactions = useMemo(() => {
    let list = [...transactions];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.referenceId.toLowerCase().includes(q) ||
          t.channel.toLowerCase().includes(q)
      );
    }

    if (typeFilter !== "all") {
      list = list.filter((t) => t.type.toLowerCase() === typeFilter.toLowerCase());
    }

    if (statusFilter !== "all") {
      list = list.filter((t) => t.status.toLowerCase() === statusFilter.toLowerCase());
    }

    list.sort((a, b) => {
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "amt-desc") return b.amount - a.amount;
      if (sortBy === "amt-asc") return a.amount - b.amount;
      return 0;
    });

    return list;
  }, [transactions, searchTerm, typeFilter, statusFilter, sortBy]);

  const totalItems = filteredTransactions.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTransactions.slice(start, start + pageSize);
  }, [filteredTransactions, currentPage, pageSize]);

  const handleWithdrawSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setModalError("");
    const amt = Number(withdrawAmount);

    if (!amt || amt < 500) {
      setModalError("Minimum payout request amount is ৳500.");
      return;
    }

    if (amt > derivedStats.availableBalance) {
      setModalError(`Requested amount exceeds your available balance of ৳${derivedStats.availableBalance.toLocaleString()}`);
      return;
    }

    if (!selectedPaymentMethod) {
      setModalError("Please select a payout method.");
      return;
    }

    setWithdrawLoading(true);
    try {
      await requestWithdrawal({ amount: amt, paymentMethodId: selectedPaymentMethod, note: withdrawNote });
      setShowWithdrawModal(false);
      setWithdrawAmount("");
      setWithdrawNote("");
    } catch {
      setModalError("Withdrawal request failed. Please try again.");
    } finally {
      setWithdrawLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & REQUEST WITHDRAWAL CTA */}
      <div className={`rounded-3xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div>
          <h2 className={`text-xl font-black tracking-tight ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            Financial Ledger & Payout History
          </h2>
          <p className={`text-xs mt-1 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            Complete transparent audit trail of payouts, commission credits, and bonuses
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowWithdrawModal(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg self-start sm:self-auto"
        >
          <Wallet className="w-4 h-4" />
          <span>Request Payout</span>
        </button>
      </div>

      {/* 2. SUMMARY STAT CARDS (iOS SQUIRCLE ICONS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Available Balance</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-xs">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${
            isLight ? "text-emerald-700" : "text-dash-text-primary"
          }`}>
            ৳{(derivedStats?.availableBalance || 0).toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Ready for on-demand withdrawal</p>
        </div>

        <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Total Payouts</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 text-white flex items-center justify-center shadow-xs">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            ৳{(derivedStats?.totalPayouts || 0).toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Disbursed to Bank / bKash</p>
        </div>

        <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Performance Bonuses</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-500 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${
            isLight ? "text-purple-700" : "text-dash-text-primary"
          }`}>
            ৳{(derivedStats?.totalBonuses || 0).toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Milestone & tier bonuses</p>
        </div>

        <div className={`rounded-3xl border p-5 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Return Adjustments</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-xs">
              <RotateCcw className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${
            isLight ? "text-rose-700" : "text-dash-text-primary"
          }`}>
            ৳{(derivedStats?.totalAdjustments || 0).toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Returns deducted from earnings</p>
        </div>
      </div>

      {/* 3. TRANSACTION HISTORY TABLE */}
      <div className={`rounded-3xl border overflow-hidden ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        {/* Table Filters */}
        <div className={`p-4 sm:p-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isLight ? "bg-slate-50/70 border-slate-200" : "bg-dash-surface/30 border-dash-border"
        }`}>
          <div className="relative flex-1 max-w-sm">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search transaction ID, description, or channel..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
            />
          </div>

          <div className={`flex items-center p-1 rounded-xl border flex-wrap gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
            {["all", "Payout Withdrawn", "Performance Bonus", "Return Adjustment"].map((tp) => {
              const isActive = typeFilter.toLowerCase() === tp.toLowerCase();
              return (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setTypeFilter(tp)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer capitalize ${
                    isActive
                      ? isLight
                        ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                        : "bg-dash-card text-dash-text-primary shadow-xs font-bold"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-dash-text-muted hover:text-dash-text-primary"
                  }`}
                >
                  {tp === "all" ? "All Types" : tp}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b text-[10px] font-extrabold tracking-wider uppercase ${
                isLight ? "border-slate-200 text-slate-500 bg-slate-50" : "border-dash-border text-dash-text-muted bg-dash-surface/50"
              }`}>
                <th className="py-3.5 pl-6">Transaction ID</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Type & Description</th>
                <th className="py-3.5 px-4">Disbursement Method</th>
                <th className="py-3.5 px-4 text-right">Amount</th>
                <th className="py-3.5 pr-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
              {paginatedList.length === 0 ? (
                <tr>
                  <td colSpan={6} className={`py-12 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    No transactions match your search and filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedList.map((tx) => {
                  const isPayout = tx.type === "Payout Withdrawn";
                  const isBonus = tx.type === "Performance Bonus";
                  const isAdjustment = tx.type === "Return Adjustment";

                  return (
                    <tr key={tx.id} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/60"}`}>
                      <td className={`py-4 pl-6 font-mono font-bold ${
                        isLight ? "text-slate-900" : "text-dash-text-primary"
                      }`}>
                        {tx.id}
                      </td>
                      <td className={`py-4 px-4 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                        {tx.formattedDate || tx.date}
                      </td>
                      <td className="py-4 px-4 max-w-[240px]">
                        <span className={`font-semibold block ${
                          isLight ? "text-slate-900" : "text-dash-text-primary"
                        }`}>
                          {tx.type}
                        </span>
                        <span className={`text-[11px] block truncate ${
                          isLight ? "text-slate-500" : "text-dash-text-muted"
                        }`}>
                          {tx.description}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] ${
                          isLight ? "bg-slate-100 border-slate-200 text-slate-700" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                        }`}>
                          <CreditCard className={`w-3 h-3 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                          <span>{tx.channel}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span
                          className={`font-black text-sm block ${
                            isPayout
                              ? isLight ? "text-sky-700" : "text-sky-400"
                              : isBonus
                              ? isLight ? "text-emerald-700" : "text-emerald-400"
                              : isAdjustment
                              ? isLight ? "text-rose-700" : "text-rose-400"
                              : isLight ? "text-slate-900" : "text-dash-text-primary"
                          }`}
                        >
                          {isAdjustment ? "-" : isBonus ? "+" : ""}৳
                          {Number(tx.amount).toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 pr-6 text-center">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            tx.status === "Completed"
                              ? isLight
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                              : isLight
                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                          }`}
                        >
                          {tx.status}
                        </span>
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
          isLight ? "border-slate-200 text-slate-500 bg-slate-50/70" : "border-dash-border text-dash-text-muted bg-dash-surface/30"
        }`}>
          <span>
            Page {currentPage} of {totalPages} ({totalItems} total transactions)
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className={`p-1.5 rounded-xl border disabled:opacity-30 transition cursor-pointer ${
                isLight
                  ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  : "bg-dash-card border-dash-border text-dash-text-primary hover:border-dash-border-focus"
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
                  ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                  : "bg-dash-card border-dash-border text-dash-text-primary hover:border-dash-border-focus"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. WITHDRAWAL MODAL */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowWithdrawModal(false)}
          />

          <div className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl z-10 space-y-4 ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-200" : "border-dash-border"
            }`}>
              <div>
                <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  Request Payout Disbursement
                </h3>
                <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  Transfers processed within 24 hours
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowWithdrawModal(false)}
                className={`p-1.5 rounded-xl border transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                    : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalError && (
              <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
                isLight ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-rose-500/15 border-rose-500/30 text-rose-400"
              }`}>
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleWithdrawSubmit} className="space-y-4 text-xs">
              <div className={`p-3 rounded-2xl border flex items-center justify-between ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
                <span className={isLight ? "text-slate-600" : "text-dash-text-muted"}>Available Balance:</span>
                <span className={`font-black text-base ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                  ৳{derivedStats?.availableBalance?.toLocaleString() || 0}
                </span>
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Withdrawal Amount (৳)
                </label>
                <input
                  type="number"
                  required
                  min="500"
                  max={derivedStats.availableBalance}
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="e.g. 15000"
                  className={`w-full px-3 py-2 rounded-xl border text-sm font-bold focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
                  }`}
                />
                <span className={`text-[10px] mt-1 block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  Min. request: ৳500
                </span>
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Payout Method
                </label>
                <select
                  value={selectedPaymentMethod}
                  onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border focus:outline-none cursor-pointer ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                >
                  {paymentMethods.map((pm) => (
                    <option key={pm.id} value={pm.id}>
                      {pm.provider} - {pm.accountNumber} ({pm.type}) {pm.isDefault ? "★ Default" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Reference Note (Optional)
                </label>
                <input
                  type="text"
                  value={withdrawNote}
                  onChange={(e) => setWithdrawNote(e.target.value)}
                  placeholder="e.g. March commission withdrawal"
                  className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowWithdrawModal(false)}
                  className={`flex-1 py-2.5 rounded-xl border font-semibold transition cursor-pointer ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                      : "bg-dash-surface border-dash-border text-dash-text-secondary"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={withdrawLoading || derivedStats.availableBalance < 500}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-40 cursor-pointer"
                >
                  {withdrawLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm Payout"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
