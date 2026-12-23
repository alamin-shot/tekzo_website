import { Tag, X } from "lucide-react";
import ProposedCouponCodeForm from "@/Components/Affiliate/Tabs/DangerZoneTab/ProposedCouponCodeForm";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface CreateRequestCustomFieldsProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function CreateRequestCustomFields({ dangerZoneTab }: CreateRequestCustomFieldsProps) {
  const { isLight, setShowRequestCouponModal } = dangerZoneTab;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-150 ${
          isLight ? "bg-slate-900/40" : "bg-black/75"
        }`}>
      <div className={`relative w-full max-w-lg rounded-3xl border p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-100" : "border-dash-border"
            }`}>
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
                }`}>
              <Tag className="w-4 h-4" />
            </div>
            <div>
              <h3 className={`text-sm font-bold ${
                    isLight ? "text-slate-900" : "text-dash-text-primary"
                  }`}>
                Request Custom Coupon
              </h3>
              <p className={`text-[11px] ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}>
                Propose a custom coupon code with active discount & expiry rules
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowRequestCouponModal(false)}
            className={`p-1 cursor-pointer transition ${
                  isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ProposedCouponCodeForm dangerZoneTab={dangerZoneTab} />
      </div>
    </div>
  );
}
