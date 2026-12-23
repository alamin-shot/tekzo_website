import { Package, X } from "lucide-react";
import ModalBody from "@/Components/Affiliate/Tabs/DangerZoneTab/ModalBody";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface AddTrackingProductModalProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function AddTrackingProductModal({ dangerZoneTab }: AddTrackingProductModalProps) {
  const { isLight, setIsAddModalOpen, justAddedProduct } = dangerZoneTab;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm animate-in fade-in-50 duration-200 ${
          isLight ? "bg-slate-900/40" : "bg-black/75"
        }`}>
      <div className={`relative w-full max-w-2xl rounded-3xl border overflow-hidden flex flex-col max-h-[90vh] ${
            isLight ? "bg-white border-slate-200 shadow-2xl" : "bg-dash-card border-dash-border shadow-2xl"
          }`}>
        {/* Modal Header */}
        <div className={`flex items-center justify-between px-6 py-5 border-b ${
              isLight ? "border-slate-100 bg-slate-50/70" : "border-dash-border bg-dash-surface/50"
            }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`font-bold text-lg ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                Add Product to Tracking
              </h3>
              <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Search store products and generate your tracked affiliate link. Products already running cannot be added again.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(false)}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-200"
                    : "bg-dash-surface border-dash-border hover:bg-dash-card-hover text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <ModalBody
          dangerZoneTab={dangerZoneTab}
          justAddedProduct={justAddedProduct}
        />

        {/* Modal Footer */}
        <div className={`px-6 py-4 border-t flex items-center justify-between ${
              isLight ? "border-slate-100 bg-slate-50/70" : "border-dash-border bg-dash-surface/50"
            }`}>
          <span className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Each product receives an exclusive tracking link with 30-day cookie attribution.
          </span>
          <button
            type="button"
            onClick={() => setIsAddModalOpen(false)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  isLight
                    ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                    : "bg-dash-card border-dash-border hover:bg-dash-card-hover text-dash-text-secondary hover:text-dash-text-primary"
                }`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
