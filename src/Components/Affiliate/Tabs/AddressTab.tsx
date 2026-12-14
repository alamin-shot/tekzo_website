"use client";
import type { FormEvent } from "react";
import type { AffiliateAddress } from "@/types/affiliate";

import React, { useState } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import { MapPin, Plus, Edit2, Trash2, CheckCircle2, X, Loader2, Phone, Home, Building, ShieldCheck } from "lucide-react";

export default function AddressTab() {
  const { addresses, addAddress, editAddress, deleteAddress, setDefaultAddress, theme } = useAffiliate();

  const isLight = theme === "light";

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [postalCode, setPostalCode] = useState("");
  const [addressType, setAddressType] = useState("Office");
  const [isDefaultShipping, setIsDefaultShipping] = useState(false);
  const [isDefaultBilling, setIsDefaultBilling] = useState(false);
  const [loading, setLoading] = useState(false);

  // Delete modal
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const openAddModal = () => {
    setEditingId(null);
    setTitle("");
    setFullName("Kawsar Hussain");
    setPhone("+880 1712-345678");
    setStreetAddress("");
    setArea("");
    setCity("Dhaka");
    setPostalCode("");
    setAddressType("Office");
    setIsDefaultShipping(addresses.length === 0);
    setIsDefaultBilling(addresses.length === 0);
    setModalOpen(true);
  };

  const openEditModal = (addr: AffiliateAddress) => {
    setEditingId(addr.id);
    setTitle(addr.title || "");
    setFullName(addr.fullName || "");
    setPhone(addr.phone || "");
    setStreetAddress(addr.streetAddress || "");
    setArea(addr.area || "");
    setCity(addr.city || "Dhaka");
    setPostalCode(addr.postalCode || "");
    setAddressType(addr.addressType || "Office");
    setIsDefaultShipping(addr.isDefaultShipping || false);
    setIsDefaultBilling(addr.isDefaultBilling || false);
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        title: title || `${addressType} Address`,
        fullName,
        phone,
        streetAddress,
        area,
        city,
        postalCode,
        addressType,
        isDefaultShipping,
        isDefaultBilling,
      };

      if (editingId) {
        await editAddress(editingId, payload);
      } else {
        await addAddress(payload);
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
      await deleteAddress(id);
      setDeleteId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER */}
      <div
        className={`rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
          isLight ? "bg-white border border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border border-dash-border shadow-xs"
        }`}
      >
        <div>
          <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Partner Address Book</h2>
          <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Dispatch locations for promotional merchandise, test samples, and tax invoicing</p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      {/* 2. ADDRESS CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {addresses.map((addr) => {
          const isHome = addr.addressType === "Home";

          return (
            <div
              key={addr.id}
              className={`rounded-3xl p-6 transition-all flex flex-col justify-between ${
                isLight
                  ? "bg-white border border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-sky-300 hover:shadow-md"
                  : "bg-dash-card border border-dash-border shadow-xs hover:border-dash-border-focus"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"}`}>
                      {isHome ? <Home className="w-4 h-4" /> : <Building className="w-4 h-4" />}
                    </div>
                    <span className={`font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{addr.title || addr.addressType}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {addr.isDefaultShipping && (
                      <span
                        className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                          isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                        }`}
                      >
                        Default
                      </span>
                    )}
                  </div>
                </div>

                <div className={`space-y-1 text-xs mb-4 ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
                  <p className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{addr.fullName}</p>
                  <p className="leading-relaxed">{addr.streetAddress}</p>
                  <p>
                    {addr.area}, {addr.city} {addr.postalCode && `- ${addr.postalCode}`}
                  </p>
                  <p className="font-mono text-[11px] pt-1 flex items-center gap-1">
                    <Phone className={`w-3 h-3 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                    <span className={isLight ? "text-slate-700" : ""}>{addr.phone}</span>
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className={`pt-3 border-t flex items-center justify-between text-xs ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
                {!addr.isDefaultShipping ? (
                  <button
                    type="button"
                    onClick={() => setDefaultAddress(addr.id, "shipping")}
                    className={`text-[11px] font-semibold cursor-pointer transition-colors ${isLight ? "text-slate-500 hover:text-sky-600" : "text-dash-text-muted hover:text-sky-400"}`}
                  >
                    Set as Default
                  </button>
                ) : (
                  <span className={`text-[10px] font-bold flex items-center gap-1 ${isLight ? "text-emerald-600" : "text-emerald-400"}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Primary Dispatch
                  </span>
                )}

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(addr)}
                    className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                      isLight
                        ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                        : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                    }`}
                    title="Edit address"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteId(addr.id)}
                    className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                      isLight
                        ? "bg-slate-100 border-slate-200 text-slate-600 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50"
                        : "bg-dash-surface border-dash-border hover:border-rose-500/50 text-dash-text-muted hover:text-rose-400"
                    }`}
                    title="Delete address"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. ADD / EDIT ADDRESS MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />

          <div
            className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl z-10 space-y-4 ${
              isLight ? "bg-white border border-slate-200 text-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.15)]" : "bg-dash-card border border-dash-border shadow-2xl text-dash-text-primary"
            }`}
          >
            <div className={`flex items-center justify-between border-b pb-3 ${isLight ? "border-slate-100" : "border-dash-border"}`}>
              <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{editingId ? "Edit Dispatch Address" : "Add Dispatch Address"}</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                  isLight ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900" : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Address Label</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Studio / Office / Home"
                    className={`w-full px-3 py-2 rounded-xl border transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
                  />
                </div>
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Location Type</label>
                  <select
                    value={addressType}
                    onChange={(e) => setAddressType(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border cursor-pointer transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
                  >
                    <option value="Office">Office / Studio</option>
                    <option value="Home">Home / Residence</option>
                    <option value="Warehouse">Warehouse / Depot</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Full Recipient Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border transition-all ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Contact Phone No</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border font-mono transition-all ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Street Address / House / Flat</label>
                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="House 24, Road 11, Block D"
                  className={`w-full px-3 py-2 rounded-xl border transition-all ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Area / Thana</label>
                  <input
                    type="text"
                    required
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="Banani"
                    className={`w-full px-3 py-2 rounded-xl border transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
                  />
                </div>
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>City / Division</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border cursor-pointer transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
                  >
                    <option value="Dhaka">Dhaka</option>
                    <option value="Chittagong">Chittagong</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Rajshahi">Rajshahi</option>
                    <option value="Khulna">Khulna</option>
                  </select>
                </div>
              </div>

              <div className="pt-1">
                <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  <input
                    type="checkbox"
                    checked={isDefaultShipping}
                    onChange={(e) => setIsDefaultShipping(e.target.checked)}
                    className={`rounded ${isLight ? "border-slate-300 text-sky-600 focus:ring-sky-500" : "border-dash-border"}`}
                  />
                  <span>Set as default primary dispatch location</span>
                </label>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={`flex-1 py-2.5 rounded-xl border font-semibold transition-colors cursor-pointer ${
                    isLight ? "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200" : "bg-dash-surface border-dash-border text-dash-text-secondary font-semibold"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Address"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. DELETE CONFIRMATION MODAL */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />

          <div
            className={`relative w-full max-w-sm rounded-3xl p-6 shadow-2xl z-10 space-y-4 text-center ${
              isLight ? "bg-white border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)]" : "bg-dash-card border border-dash-border shadow-2xl"
            }`}
          >
            <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Delete Address?</h3>
            <p className={`text-xs ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>Are you sure you want to remove this address from your address book?</p>

            <div className="flex gap-2 pt-2 text-xs">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className={`flex-1 py-2.5 rounded-xl border font-semibold transition-colors cursor-pointer ${
                  isLight ? "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleteLoading}
                onClick={() => handleDelete(deleteId)}
                className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition cursor-pointer disabled:opacity-50"
              >
                {deleteLoading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
