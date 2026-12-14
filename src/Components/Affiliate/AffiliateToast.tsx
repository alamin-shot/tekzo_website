"use client";

import React from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export default function AffiliateToast() {
  const { toasts, removeToast, theme } = useAffiliate();

  const isLight = theme === "light";

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success";
        const isError = toast.type === "error";

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-2xl border shadow-2xl transition-all duration-200 animate-in fade-in slide-in-from-bottom-3 ${
              isLight
                ? "bg-white/95 backdrop-blur-md border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.12)] text-slate-900"
                : "ios-glass border-dash-border shadow-2xl text-dash-text-primary"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-xs ${
                isSuccess
                  ? isLight
                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                    : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : isError
                  ? isLight
                    ? "bg-rose-50 text-rose-600 border border-rose-200"
                    : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                  : isLight
                    ? "bg-sky-50 text-sky-600 border border-sky-200"
                    : "bg-sky-500/20 text-sky-400 border border-sky-500/30"
              }`}
            >
              {isSuccess && <CheckCircle2 className="w-4 h-4" />}
              {isError && <AlertCircle className="w-4 h-4" />}
              {!isSuccess && !isError && <Info className="w-4 h-4" />}
            </div>

            <div className="flex-1 min-w-0 pt-0.5">
              {toast.title && (
                <p className={`text-xs font-bold leading-tight mb-0.5 ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {toast.title}
                </p>
              )}
              <p className={`text-xs leading-relaxed break-words ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
                {toast.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className={`flex-shrink-0 p-1 rounded-lg transition cursor-pointer ${
                isLight
                  ? "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  : "text-dash-text-muted hover:text-dash-text-primary hover:bg-dash-surface"
              }`}
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
