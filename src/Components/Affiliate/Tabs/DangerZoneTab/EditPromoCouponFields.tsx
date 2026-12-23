import { Edit3, X } from "lucide-react";
import CouponCodeForm from "@/Components/Affiliate/Tabs/DangerZoneTab/CouponCodeForm";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type EditPromoCouponFieldsProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "editCouponModal" | "setEditCouponModal" | "handleSaveEditCoupon"
>;

export default function EditPromoCouponFields({
  isLight,
  editCouponModal,
  setEditCouponModal,
  handleSaveEditCoupon,
}: EditPromoCouponFieldsProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className={`relative w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto border ${
              isLight
                ? "bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                : "bg-dash-card border-dash-border"
            }`}
      >
        <div
          className={`flex items-center justify-between border-b pb-3 ${
                isLight ? "border-slate-100" : "border-dash-border"
              }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
                  }`}
            >
              <Edit3 className="w-4 h-4" />
            </div>
            <div>
              <h3
                className={`text-sm font-bold ${
                      isLight ? "text-slate-900" : "text-dash-text-primary"
                    }`}
              >
                Edit Promo Coupon
              </h3>
              <p
                className={`text-[11px] font-mono font-bold ${
                      isLight ? "text-sky-700" : "text-sky-400"
                    }`}
              >
                {editCouponModal.coupon?.code}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditCouponModal((prev) => ({ ...prev, isOpen: false }))
            }
            className={`p-1 cursor-pointer transition ${
                  isLight
                    ? "text-slate-400 hover:text-slate-700"
                    : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <CouponCodeForm
          handleSaveEditCoupon={handleSaveEditCoupon}
          isLight={isLight}
          editCouponModal={editCouponModal}
          setEditCouponModal={setEditCouponModal}
        />
      </div>
    </div>
  );
}
