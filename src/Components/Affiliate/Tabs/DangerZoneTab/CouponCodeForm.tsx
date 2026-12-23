import CouponCodeField from "@/Components/Affiliate/Tabs/DangerZoneTab/CouponCodeField";
import StatusToggleSection from "@/Components/Affiliate/Tabs/DangerZoneTab/StatusToggleSection";
import DiscountTypeValueField from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeValueField";
import MinOrderMaxFields from "@/Components/Affiliate/Tabs/DangerZoneTab/MinOrderMaxFields";
import ExpiryDateCalendarPicker from "@/Components/Affiliate/Tabs/DangerZoneTab/ExpiryDateCalendarPicker";
import CancelSaveChangesSection from "@/Components/Affiliate/Tabs/DangerZoneTab/CancelSaveChangesSection";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type CouponCodeFormProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "handleSaveEditCoupon" | "isLight" | "editCouponModal" | "setEditCouponModal"
>;

export default function CouponCodeForm({
  handleSaveEditCoupon,
  isLight,
  editCouponModal,
  setEditCouponModal,
}: CouponCodeFormProps) {
  return (
    <form onSubmit={handleSaveEditCoupon} className="space-y-3.5 text-xs">
      {/* Coupon Code */}
      <CouponCodeField
        isLight={isLight}
        editCouponModal={editCouponModal}
        setEditCouponModal={setEditCouponModal}
      />

      {/* Status Toggle */}
      <StatusToggleSection
        isLight={isLight}
        setEditCouponModal={setEditCouponModal}
        editCouponModal={editCouponModal}
      />

      {/* Discount Type & Value */}
      <DiscountTypeValueField
        editCouponModal={editCouponModal}
        setEditCouponModal={setEditCouponModal}
        isLight={isLight}
      />

      {/* Min Order & Max Discount */}
      <MinOrderMaxFields
        isLight={isLight}
        editCouponModal={editCouponModal}
        setEditCouponModal={setEditCouponModal}
      />

      {/* Campaign Description */}
      <div>
        <label
          className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}
        >
          Campaign Description
        </label>
        <textarea
          rows={2}
          value={editCouponModal.description}
          onChange={(e) =>
            setEditCouponModal((prev) => ({
              ...prev,
              description: e.target.value,
            }))
          }
          placeholder="e.g. Special community promotion for followers"
          className={`w-full px-3.5 py-2 rounded-xl border resize-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                  }`}
        />
      </div>

      {/* Expiry Date with CalendarPicker */}
      <ExpiryDateCalendarPicker
        isLight={isLight}
        editCouponModal={editCouponModal}
        setEditCouponModal={setEditCouponModal}
      />

      <CancelSaveChangesSection
        isLight={isLight}
        setEditCouponModal={setEditCouponModal}
      />
    </form>
  );
}
