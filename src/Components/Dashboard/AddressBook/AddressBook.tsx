"use client";

import AddAddressPopup from "@/Components/Dashboard/AddressBook/AddAddressPopup";
import { useAddressBook } from "@/Components/Dashboard/AddressBook/hooks/useAddressBook";
import AddressBookHeader from "@/Components/Dashboard/AddressBook/AddressBookHeader";
import AddressSections from "@/Components/Dashboard/AddressBook/AddressSections";

export default function AddressBook() {
  const addressBook = useAddressBook();
  const {
    loading, addresses, openNew, setEditData, editData, takenTypes, newType,
    handleSaveAddress,
  } = addressBook;

  return (
    <div className="w-full space-y-6">
      <title>Address Book - Tekzo Dashboard</title>

      {/* Header section */}
      <AddressBookHeader loading={loading} addresses={addresses} openNew={openNew} />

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
        <AddressSections addressBook={addressBook} />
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
