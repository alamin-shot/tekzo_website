"use client";

import { UserRound } from "lucide-react";
import type { CheckoutRecipientProps } from "@/types/address";
import { addressContactOf, addressRecipientOf } from "@/helpers/address";

const inputCls =
  "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 bg-dark outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20 placeholder:text-gray-400";

// Checkout: who receives the order, plus a per-order "send to someone else" override
// (POST /checkouts recipient_name / recipient_phone). Off = the address's saved recipient.
export default function CheckoutRecipient({ address, self = null, embedded = false, value, onChange, errors }: CheckoutRecipientProps) {
  const saved = address ? (addressRecipientOf(address) ?? addressContactOf(address)) : self;
  const receiver = value.enabled ? { name: value.name.trim(), phone: value.phone.trim() } : saved;

  return (
    <div className={embedded ? "pt-4 mt-1 border-t border-gray-100 w-full space-y-4" : "bg-dark rounded-2xl border border-gray-100 shadow-sm p-6 w-full space-y-4"}>
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
          <UserRound size={18} />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">Receiver</p>
          <p className="text-sm font-semibold text-gray-800 break-words">
            {receiver && (receiver.name || receiver.phone) ? [receiver.name, receiver.phone].filter(Boolean).join(" • ") : "—"}
          </p>
        </div>
      </div>

      <label className="flex items-center gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={value.enabled}
          onChange={(e) => onChange({ ...value, enabled: e.target.checked })}
          className="w-4 h-4 accent-secondary"
        />
        <span className="text-sm font-semibold text-gray-700">Send this order to someone else</span>
      </label>

      {value.enabled && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold tracking-widest uppercase text-gray-400">Recipient Name *</label>
            <input
              className={`${inputCls} ${errors.recipient_name ? "border-red-400" : ""}`}
              placeholder="Who will receive the order"
              value={value.name}
              onChange={(e) => onChange({ ...value, name: e.target.value })}
            />
            {errors.recipient_name && <p className="text-xs text-red-500">{errors.recipient_name}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold tracking-widest uppercase text-gray-400">Recipient Phone *</label>
            <input
              type="tel"
              className={`${inputCls} ${errors.recipient_phone ? "border-red-400" : ""}`}
              placeholder="01XXXXXXXXX"
              value={value.phone}
              onChange={(e) => onChange({ ...value, phone: e.target.value })}
            />
            {errors.recipient_phone && <p className="text-xs text-red-500">{errors.recipient_phone}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
