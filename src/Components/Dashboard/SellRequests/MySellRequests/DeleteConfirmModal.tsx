import type { DeleteConfirmModalProps } from "@/types/props/dashboard";
import { TriangleAlert } from "lucide-react";
import { nodeOf } from "@/lib/render";
import { fieldsOf } from "@/lib/json";

export function DeleteConfirmModal({ request, onCancel, onConfirm, deleting }: DeleteConfirmModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 transition-all"
      onClick={onCancel}
    >
      <div
        className="bg-white dark:bg-[#0f182c] border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl w-full max-w-sm p-6 sm:p-7 text-center transition-transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto mb-4 text-rose-500 shadow-sm">
          <TriangleAlert size={26} />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
          Delete this listing?
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            &quot;{nodeOf(fieldsOf(request).ad_title)}&quot;
          </span>{" "}
          will be permanently removed. This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="dash-btn dash-btn-secondary flex-1 py-2.5 text-xs"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="dash-btn dash-btn-danger flex-1 py-2.5 text-xs"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
