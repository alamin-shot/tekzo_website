"use client";

import Link from "next/link";
import {
  Smartphone
} from "lucide-react";
import { fieldsOf, lengthStrict } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { DeleteConfirmModal } from "@/Components/Dashboard/SellRequests/MySellRequests/DeleteConfirmModal";
import { useMySellRequests } from "@/Components/Dashboard/SellRequests/MySellRequests/hooks/useMySellRequests";
import SellRequestPagination from "@/Components/Dashboard/SellRequests/MySellRequests/SellRequestPagination";
import SellRequestLog from "@/Components/Dashboard/SellRequests/MySellRequests/SellRequestLog";

export default function MySellRequests() {
  const mySellRequests = useMySellRequests();
  const {
    loading, requests, currentPage, totalPages, error, setDeleteTarget, deletingId,
    deleteTarget, confirmDelete, setCurrentPage,
  } = mySellRequests;

  return (
    <div className="w-full space-y-6">
      <title>My Sell Requests - Tekzo Dashboard</title>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              My Sell Requests
            </h1>
            {!loading && (
              <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {nodeOf(lengthStrict(requests))} {lengthStrict(requests) === 1 ? "listing" : "listings"}
              </span>
            )}
          </div>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track approval status and offers for devices you have submitted
          </p>
        </div>

        <Link
          href="/dashboard/sell-your-device"
          className="dash-btn dash-btn-primary self-start sm:self-auto inline-flex items-center gap-2 text-xs px-5 py-2.5"
        >
          <Smartphone size={15} />
          <span>+ Sell a Device</span>
        </Link>
      </div>

      <SellRequestLog mySellRequests={mySellRequests} error={error} />

      {nodeOf(deleteTarget && (
        <DeleteConfirmModal
          request={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
          deleting={deletingId === fieldsOf(deleteTarget).id}
        />
      ))}

      {Number(totalPages) > 1 && (
        <SellRequestPagination
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
