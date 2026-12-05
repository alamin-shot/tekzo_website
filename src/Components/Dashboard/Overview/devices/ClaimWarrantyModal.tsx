"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { FormEvent } from "react";
import type { ClaimWarrantyModalProps } from "@/types/props/dashboard";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { apiErrorMessage, fieldErrorOf } from "@/lib/http/apiErrorMessage";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

const MIN = 10;
const MAX = 1000;

/**
 * File a warranty claim for one device (POST /customer/warranty-claims, the
 * same call ClaimWarranty.tsx makes). Overlay and box copy PayNowModal in
 * all-orders. Portaled to <body> so the card's notch mask cannot clip it.
 */
export default function ClaimWarrantyModal({ serial, name, onClose, onSubmitted }: ClaimWarrantyModalProps) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const titleId = useId();
  const fieldId = useId();

  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const text = reason.trim();
    if (text.length < MIN) {
      setError(`Please describe the problem (at least ${MIN} characters).`);
      return;
    }
    if (text.length > MAX) {
      setError(`Please keep it under ${MAX} characters.`);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await clientFetchAPI("/customer/warranty-claims", "POST", { serial_number: serial, reason: text });
      onSubmitted();
    } catch (err) {
      setError(fieldErrorOf(err, "reason") ?? fieldErrorOf(err, "serial_number") ?? apiErrorMessage(err, "Could not submit the claim. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in-50 duration-200"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-white dark:bg-[#0f182c] border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl w-full max-w-sm p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
        >
          <X size={16} aria-hidden />
        </button>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="pr-8">
            <h3 id={titleId} className="text-lg font-bold text-slate-900 dark:text-white">
              Claim warranty
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {name} · Serial <span className="font-mono">{serial}</span>
            </p>
          </div>

          <label htmlFor={fieldId} className="flex flex-col gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
            What&apos;s wrong with it?
            <textarea
              id={fieldId}
              rows={4}
              value={reason}
              maxLength={MAX}
              onChange={(e) => setReason(e.target.value)}
              placeholder="E.g. the screen flickers after charging"
              aria-invalid={error ? true : undefined}
              className="resize-none rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] p-3 text-sm font-normal text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-dash-accent"
            />
          </label>

          {error ? (
            <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {error}
            </p>
          ) : null}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-slate-900 cursor-pointer"
            >
              {submitting ? "Submitting…" : "Submit claim"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
