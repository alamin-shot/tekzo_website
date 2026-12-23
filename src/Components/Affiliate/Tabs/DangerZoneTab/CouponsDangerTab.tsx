import { Plus, Tag } from "lucide-react";
import CouponsList from "@/Components/Affiliate/Tabs/DangerZoneTab/CouponsList";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface CouponsDangerTabProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function CouponsDangerTab({ dangerZoneTab }: CouponsDangerTabProps) {
  const {
    isLight, filteredCoupons, setShowRequestCouponModal, searchQuery,
    handleOpenEditCouponModal, handleOpenDeleteSingleCoupon,
  } = dangerZoneTab;

  return (
    <div className="space-y-4">
      {/* Action Bar */}
      <div
        className={`rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border transition-colors ${
              isLight
                ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                : "bg-dash-card border-dash-border shadow-xs"
            }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`text-xs font-bold ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}
          >
            Promo Coupons ({filteredCoupons.length})
          </span>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto flex-wrap">
          {/* Request Custom Coupon */}
          <button
            type="button"
            onClick={() => setShowRequestCouponModal(true)}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Request Custom Coupon</span>
          </button>
        </div>
      </div>

      {/* Coupons List (GitHub Danger Cards) */}
      {filteredCoupons.length === 0 ? (
        <div
          className={`p-12 text-center rounded-3xl border space-y-3 ${
                isLight
                  ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                  : "bg-dash-card border-dash-border"
              }`}
        >
          <Tag className="w-10 h-10 text-dash-text-muted mx-auto opacity-50" />
          <div>
            <p
              className={`text-sm font-bold ${
                    isLight ? "text-slate-900" : "text-dash-text-primary"
                  }`}
            >
              No coupons found
            </p>
            <p
              className={`text-xs mt-1 ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
            >
              {searchQuery
                ? "Try searching with different keywords."
                : "No promo coupons are registered."}
            </p>
          </div>
          {!searchQuery && (
            <button
              type="button"
              onClick={() => setShowRequestCouponModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer shadow-md mt-2"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Request Your First Coupon</span>
            </button>
          )}
        </div>
      ) : (
        <CouponsList
          filteredCoupons={filteredCoupons}
          isLight={isLight}
          handleOpenEditCouponModal={handleOpenEditCouponModal}
          handleOpenDeleteSingleCoupon={handleOpenDeleteSingleCoupon}
        />
      )}
    </div>
  );
}
