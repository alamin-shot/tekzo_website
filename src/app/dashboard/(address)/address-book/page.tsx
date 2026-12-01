"use client";

import AddressCard from "@/Components/Dashboard/AddressBook/AddressCard";
import AddressSlotCard from "@/Components/Dashboard/AddressBook/AddressSlotCard";
import AddAddressPopup from "@/Components/Dashboard/AddressBook/AddAddressPopup";
import Link from "next/link";
import { useState, useEffect, useEffectEvent } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { FiPlus } from "react-icons/fi";
import type { AddressSavePayload } from "@/types/props/dashboard";
import type { AddressType } from "@/types/address";
import { fieldsOf, lengthStrict, rec } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import { addressOfType, addressTypeOf } from "@/lib/address";

export default function AddressBook() {
  const [addresses, setAddresses] = useState<unknown>([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState<unknown>(null);
  const [newType, setNewType] = useState<AddressType | undefined>(undefined);

  // GET /customer/addresses is sorted: Home, Office, then Other (newest first).
  const list = Array.isArray(addresses) ? addresses : [];
  const home = addressOfType(list, "home");
  const office = addressOfType(list, "office");
  const others = list.filter((a) => addressTypeOf(a) === "other");
  const takenTypes: AddressType[] = [...(home ? ["home" as const] : []), ...(office ? ["office" as const] : [])];

  const openNew = (type?: AddressType) => {
    setNewType(type);
    setEditData({});
  };

  // ✅ Addresses fetch
  // State is only set in promise callbacks, so this can run straight from mount.
  const loadAddresses = () =>
    clientFetchAPI("/customer/addresses", "GET")
      .then((data: unknown) => setAddresses(rec(data)?.data || []))
      .catch((err: unknown) => console.error("Failed to fetch addresses:", err))
      .finally(() => setLoading(false));

  const fetchAddresses = async () => {
    setLoading(true);
    await loadAddresses();
  };

  // `loading` starts true, so the first load needs no reset.
  const loadInitialAddresses = useEffectEvent(() => {
    void loadAddresses();
  });

  useEffect(() => {
    loadInitialAddresses();
  }, []);

  const handleSaveAddress = async (formData: AddressSavePayload) => {
    try {
      if (rec(editData)?.id) {
        await clientFetchAPI(
          `/customer/addresses/${String(fieldsOf(editData).id)}`,
          "PUT",
          formData,
        );
      } else {
        await clientFetchAPI("/customer/addresses", "POST", formData);
      }
      await fetchAddresses();
      setEditData(null);
    } catch (err) {
      console.error("Failed to save address:", err);
      throw err;
    }
  };

  return (
    <div className="w-full space-y-6">
      <title>Address Book - Tekzo Dashboard</title>

      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Address Book
            </h1>
            {!loading && (
              <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {nodeOf(lengthStrict(addresses))} {lengthStrict(addresses) === 1 ? "address" : "addresses"}
              </span>
            )}
          </div>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your delivery and billing locations for lightning fast checkouts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/dashboard/default-shipping-address"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f182c] shadow-sm hover:border-emerald-500/30 transition-all"
          >
            Default Shipping
          </Link>
          <Link
            href="/dashboard/default-billing-address"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f182c] shadow-sm hover:border-emerald-500/30 transition-all"
          >
            Default Billing
          </Link>
          <button
            onClick={() => openNew("other")}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-xl shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95 transition-all cursor-pointer"
          >
            <FiPlus size={16} />
            <span>Add Address</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 p-6 space-y-4 animate-pulse shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div className="h-5 w-20 bg-slate-200 dark:bg-white/10 rounded-lg" />
                <div className="h-5 w-16 bg-slate-200 dark:bg-white/10 rounded-lg" />
              </div>
              <div className="h-4 w-3/4 bg-slate-200 dark:bg-white/10 rounded-lg" />
              <div className="h-3 w-1/2 bg-slate-100 dark:bg-white/5 rounded-lg" />
              <div className="h-9 bg-slate-100 dark:bg-white/5 rounded-xl w-full pt-2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Home + Office: one slot each */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Home &amp; Office</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              <AddressSlotCard type="home" address={home} onAdd={openNew} onEdit={setEditData} />
              <AddressSlotCard type="office" address={office} onAdd={openNew} onEdit={setEditData} />
            </div>
          </section>

          {/* Other addresses: unlimited, custom names */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Other Addresses{others.length > 0 ? ` (${others.length})` : ""}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {others.map((addr) => (
                <AddressCard key={idKey(addr)} address={addr} onEdit={setEditData} />
              ))}

              {/* Add New Address Card */}
              <button
                onClick={() => openNew("other")}
                className="group rounded-3xl border-2 border-dashed border-slate-200 dark:border-white/10 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 bg-slate-50/50 dark:bg-white/[0.01] hover:bg-emerald-500/[0.02] p-8 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer min-h-[200px]"
              >
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 flex items-center justify-center text-slate-400 dark:text-slate-400 group-hover:text-emerald-500 transition-colors shadow-sm">
                  <FiPlus size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    Add new address
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    Name it anything, like Mom&apos;s house or Gym
                  </p>
                </div>
              </button>
            </div>
          </section>
        </div>
      )}

      {editData !== null && (
        <AddAddressPopup
          initialData={editData}
          takenTypes={takenTypes}
          defaultType={newType}
          onClose={() => setEditData(null)}
          onSave={handleSaveAddress}
        />
      )}
    </div>
  );
}
