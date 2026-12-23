import ValueField from "@/Components/Affiliate/Tabs/DangerZoneTab/ValueField";
import CouponLimitFields from "@/Components/Affiliate/Tabs/DangerZoneTab/CouponLimitFields";
import EasyAccessPremiumField from "@/Components/Affiliate/Tabs/DangerZoneTab/EasyAccessPremiumField";
import CouponFormActions from "@/Components/Affiliate/Tabs/DangerZoneTab/CouponFormActions";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface ProposedCouponCodeFormProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function ProposedCouponCodeForm({ dangerZoneTab }: ProposedCouponCodeFormProps) {
  const {
    handleCreateCouponSubmit, isLight, reqCode, setReqCode, reqDesc, setReqDesc,
    setShowRequestCouponModal, createModalLoading,
  } = dangerZoneTab;

  return (
    <form onSubmit={handleCreateCouponSubmit} className="space-y-3.5 text-xs">
      <div>
        <label className={`block font-semibold mb-1 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
          Proposed Coupon Code
        </label>
        <input
          type="text"
          required
          value={reqCode}
          onChange={(e) => setReqCode(e.target.value.toUpperCase())}
          placeholder="e.g. TEKZO-SPECIAL20"
          className={`w-full px-3.5 py-2.5 rounded-xl border font-mono uppercase focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                  }`}
        />
      </div>

      <ValueField dangerZoneTab={dangerZoneTab} />

      {/* Min Order & Max Discount Inputs - No hover arrows, no restrictions, completely optional */}
      <CouponLimitFields dangerZoneTab={dangerZoneTab} />

      <div>
        <label className={`block font-semibold mb-1 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
          Campaign Description
        </label>
        <textarea
          rows={2}
          value={reqDesc}
          onChange={(e) => setReqDesc(e.target.value)}
          placeholder="e.g. Special community promotion for followers"
          className={`w-full px-3.5 py-2 rounded-xl border focus:outline-none resize-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                  }`}
        />
      </div>

      {/* Easy-Access Premium UI Calendar for Expiry Date Set */}
      <EasyAccessPremiumField dangerZoneTab={dangerZoneTab} />

      <CouponFormActions
        isLight={isLight}
        setShowRequestCouponModal={setShowRequestCouponModal}
        createModalLoading={createModalLoading}
      />
    </form>
  );
}
