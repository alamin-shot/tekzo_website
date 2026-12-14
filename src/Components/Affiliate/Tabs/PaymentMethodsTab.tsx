"use client";
import type { FormEvent } from "react";
import type { AffiliatePaymentMethod } from "@/types/affiliate";

import React, { useState } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  CreditCard,
  Building,
  Smartphone,
  Plus,
  CheckCircle2,
  Trash2,
  Edit2,
  X,
  Loader2,
  ShieldCheck,
  Star,
} from "lucide-react";

export default function PaymentMethodsTab() {
  const {
    paymentMethods,
    addPaymentMethod,
    editPaymentMethod,
    deletePaymentMethod,
    setDefaultPaymentMethod,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  // Modal State for Add / Edit
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [methodType, setMethodType] = useState("bank"); // 'bank' | 'bkash' | 'nagad'
  const [bankName, setBankName] = useState("The City Bank Limited");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [branch, setBranch] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [walletNumber, setWalletNumber] = useState("");
  const [isDefault, setIsDefault] = useState(false);
  const [loading, setLoading] = useState(false);

  // Delete confirmation
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const openAddModal = () => {
    setEditingId(null);
    setMethodType("bank");
    setBankName("The City Bank Limited");
    setAccountName("");
    setAccountNumber("");
    setBranch("");
    setRoutingNumber("");
    setWalletNumber("");
    setIsDefault(paymentMethods.length === 0);
    setModalOpen(true);
  };

  const openEditModal = (pm: AffiliatePaymentMethod) => {
    setEditingId(pm.id);
    setMethodType(pm.type || "bank");
    setBankName(pm.bankName || "The City Bank Limited");
    setAccountName(pm.accountName || "");
    setAccountNumber(pm.accountNumber || "");
    setBranch(pm.branch || "");
    setRoutingNumber(pm.routingNumber || "");
    setWalletNumber(pm.walletNumber || "");
    setIsDefault(pm.isDefault || false);
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        type: methodType,
        provider:
          methodType === "bank"
            ? bankName
            : methodType === "bkash"
            ? "bKash"
            : "Nagad",
        bankName: methodType === "bank" ? bankName : undefined,
        accountName: methodType === "bank" ? accountName : undefined,
        accountNumber: methodType === "bank" ? accountNumber : walletNumber,
        branch: methodType === "bank" ? branch : undefined,
        routingNumber: methodType === "bank" ? routingNumber : undefined,
        walletNumber: methodType !== "bank" ? walletNumber : undefined,
        isDefault,
      };

      if (editingId) {
        await editPaymentMethod(editingId, payload);
      } else {
        await addPaymentMethod(payload);
      }
      setModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string | null) => {
    if (!id) return;
    setDeleteLoading(true);
    try {
      await deletePaymentMethod(id);
      setDeleteConfirmId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER */}
      <div className={`rounded-3xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div>
          <h2 className={`text-xl font-black tracking-tight ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            Payout Accounts & Disbursement Methods
          </h2>
          <p className={`text-xs mt-1 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            Manage your verified bank accounts, bKash, and Nagad wallets for commission payouts
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Payout Account</span>
        </button>
      </div>

      {/* 2. PAYMENT METHOD CARDS (iOS WALLET STYLE) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {paymentMethods.map((pm) => {
          const isBank = pm.type === "bank" || pm.provider?.toLowerCase().includes("bank");
          const isBkash = pm.type === "bkash" || pm.provider?.toLowerCase().includes("bkash");

          return (
            <div
              key={pm.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between relative transition-all group ${
                pm.isDefault
                  ? isLight
                    ? "bg-white border-sky-400 ring-1 ring-sky-400/30 shadow-md"
                    : "bg-gradient-to-br from-dash-card to-dash-surface border-sky-500/40 ring-1 ring-sky-500/20 shadow-xs"
                  : isLight
                    ? "bg-white border-slate-200 hover:border-slate-300 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus shadow-xs"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-xs ${
                      isBkash
                        ? "bg-gradient-to-tr from-pink-600 to-rose-500"
                        : isBank
                        ? "bg-gradient-to-tr from-blue-600 to-indigo-500"
                        : "bg-gradient-to-tr from-orange-500 to-amber-500"
                    }`}
                  >
                    {isBank ? <Building className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                  </div>

                  {pm.isDefault ? (
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                      isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/30"
                    }`}>
                      <Star className="w-3 h-3 fill-current" />
                      Default Method
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDefaultPaymentMethod(pm.id)}
                      className={`text-[11px] font-semibold cursor-pointer ${
                        isLight ? "text-slate-500 hover:text-sky-600" : "text-dash-text-muted hover:text-sky-400"
                      }`}
                    >
                      Make Default
                    </button>
                  )}
                </div>

                <h3 className={`text-base font-bold mb-1 ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}>
                  {pm.provider || pm.name}
                </h3>
                <span className={`text-xs font-mono font-bold block mb-3 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
                  {pm.accountNumber || pm.walletNumber}
                </span>

                {pm.accountName && (
                  <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    Name: <strong className={isLight ? "text-slate-900" : "text-dash-text-primary"}>{pm.accountName}</strong>
                  </p>
                )}
                {pm.branch && (
                  <p className={`text-[11px] mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Branch: {pm.branch}</p>
                )}
              </div>

              {/* Bottom Actions */}
              <div className={`pt-4 mt-4 border-t flex items-center justify-between text-xs ${
                isLight ? "border-slate-100" : "border-dash-border-subtle"
              }`}>
                <span className={`text-[10px] font-bold flex items-center gap-1 ${
                  isLight ? "text-emerald-700" : "text-emerald-400"
                }`}>
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(pm)}
                    className={`p-1.5 rounded-xl border transition cursor-pointer ${
                      isLight
                        ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900"
                        : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                    }`}
                    title="Edit account"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(pm.id)}
                    className={`p-1.5 rounded-xl border transition cursor-pointer ${
                      isLight
                        ? "bg-slate-100 hover:bg-rose-50 border-slate-200 hover:border-rose-200 text-slate-600 hover:text-rose-600"
                        : "bg-dash-surface border-dash-border hover:border-rose-500/50 text-dash-text-muted hover:text-rose-400"
                    }`}
                    title="Delete account"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />

          <div className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl z-10 space-y-4 ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-200" : "border-dash-border"
            }`}>
              <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                {editingId ? "Edit Payout Method" : "Add Payout Method"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={`p-1.5 rounded-xl border transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-800"
                    : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Type Switcher */}
            <div className={`w-full flex justify-between p-1 border rounded-2xl ${
              isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
              <button
                type="button"
                onClick={() => setMethodType("bank")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  methodType === "bank"
                    ? isLight
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                      : "bg-dash-card text-dash-text-primary shadow-xs"
                    : isLight
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                Bank Transfer
              </button>
              <button
                type="button"
                onClick={() => setMethodType("bkash")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  methodType === "bkash"
                    ? isLight
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                      : "bg-dash-card text-dash-text-primary shadow-xs"
                    : isLight
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                bKash
              </button>
              <button
                type="button"
                onClick={() => setMethodType("nagad")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  methodType === "nagad"
                    ? isLight
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                      : "bg-dash-card text-dash-text-primary shadow-xs"
                    : isLight
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                Nagad
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              {methodType === "bank" ? (
                <>
                  <div>
                    <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                      Bank Name
                    </label>
                    <input
                      type="text"
                      required
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      placeholder="The City Bank Ltd"
                      className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                      Account Holder Name
                    </label>
                    <input
                      type="text"
                      required
                      value={accountName}
                      onChange={(e) => setAccountName(e.target.value)}
                      placeholder="Full Name as registered with bank"
                      className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                      }`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                        Account Number
                      </label>
                      <input
                        type="text"
                        required
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                        placeholder="110123456789"
                        className={`w-full px-3 py-2 rounded-xl border font-mono focus:outline-none transition ${
                          isLight
                            ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                            : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                        Branch
                      </label>
                      <input
                        type="text"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        placeholder="Gulshan Branch"
                        className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                          isLight
                            ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                            : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                        }`}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                    {methodType === "bkash" ? "bKash" : "Nagad"} Personal / Merchant Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={walletNumber}
                    onChange={(e) => setWalletNumber(e.target.value)}
                    placeholder="+880 1700-000000"
                    className={`w-full px-3 py-2 rounded-xl border font-mono focus:outline-none transition ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
                  />
                </div>
              )}

              <div>
                <label className={`flex items-center gap-2 cursor-pointer pt-1 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
                  <input
                    type="checkbox"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span>Set as default payout destination</span>
                </label>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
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
                  disabled={loading}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. DELETE CONFIRMATION MODAL */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setDeleteConfirmId(null)}
          />

          <div className={`relative w-full max-w-sm rounded-3xl border p-6 shadow-2xl z-10 space-y-4 text-center ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
            <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Remove Payout Method?
            </h3>
            <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Are you sure you want to remove this account from your profile? Any active payouts currently processing will complete to this account.
            </p>

            <div className="flex gap-2 pt-2 text-xs">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className={`flex-1 py-2.5 rounded-xl border font-semibold transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleteLoading}
                onClick={() => handleDelete(deleteConfirmId)}
                className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition cursor-pointer"
              >
                {deleteLoading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : "Remove"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
