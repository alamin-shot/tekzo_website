import { Link2, X } from "lucide-react";
import type { useCreateLinkModal } from "@/Components/Affiliate/Tracking/CreateLinkModal/hooks/useCreateLinkModal";

type ModalHeaderProps = Pick<
  ReturnType<typeof useCreateLinkModal>,
  | "isLight" | "refCode" | "handleClose"
>;

export default function ModalHeader({ isLight, refCode, handleClose }: ModalHeaderProps) {
  return (
    <div className={`p-5 sm:p-6 border-b flex items-center justify-between ${
          isLight ? "bg-slate-50/90 border-slate-200" : "bg-dash-surface/80 border-dash-border"
        }`}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md">
          <Link2 className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className={`text-base sm:text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Create Referral Link
            </h3>
            <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] border font-mono ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/20"
                }`}>
              {refCode}
            </span>
          </div>
          <p className={`text-xs mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Paste any link to generate your affiliate tracking URL
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close modal"
        className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
              isLight
                ? "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
                : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
