import { labelClass, inputClass } from "@/Components/Checkout/checkoutStyles";
import { nodeOf } from "@/lib/render";
import type { useCheckout } from "@/Components/Checkout/hooks/useCheckout";

interface GuestContactFieldsProps {
  checkout: ReturnType<typeof useCheckout>;
  otpError: unknown;
}

export default function GuestContactFields({ checkout, otpError }: GuestContactFieldsProps) {
  const {
    form, handleChange, emailError, otpVerified, otpRequired, handleSendOtp, otpCountdown,
    isSendingOtp, otpSent, otpInput, setOtpInput, handleVerifyOtp,
  } = checkout;

  return (
    <div className="bg-dark rounded-2xl p-7 border border-gray-100 shadow-sm">
      <p className={labelClass}>Contact</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={labelClass}>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={form.email}
            onChange={handleChange}
            className={inputClass + (emailError ? " border-red-500 ring-1 ring-red-200" : "")}
          />
          {emailError && <p className="mt-2 text-sm text-red-500">{emailError}</p>}
        </div>
        <div>
          <label className={labelClass}>Phone *</label>
          <div className="flex gap-2">
            <input
              type="tel"
              name="phone"
              placeholder="11 Digits Phone No"
              value={form.phone}
              onChange={handleChange}
              disabled={otpVerified}
              className={inputClass + (otpVerified ? " opacity-60" : "")}
            />
            {!otpRequired ? null : otpVerified ? (
              <div className="px-4 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold flex items-center whitespace-nowrap">✓ Verified</div>
            ) : (
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={otpCountdown > 0 || isSendingOtp}
                className={`px-4 py-2.5 rounded-xl text-white text-sm font-semibold whitespace-nowrap ${otpCountdown > 0 || isSendingOtp ? "bg-gray-300 cursor-not-allowed" : "bg-gray-900 hover:bg-black"}`}
              >
                {otpCountdown > 0 ? `Resend in ${otpCountdown}s` : otpSent ? "Resend OTP" : "Send OTP"}
              </button>
            )}
          </div>
          {nodeOf(otpError && <p className="mt-2 text-sm text-red-500">{nodeOf(otpError)}</p>)}
          {otpRequired && otpSent && !otpVerified && (
            <div className="mt-2 flex gap-2">
              <input type="text" placeholder="Ex. 123456" value={otpInput} onChange={(e) => setOtpInput(e.target.value)} className={inputClass} />
              <button type="button" onClick={handleVerifyOtp} className="px-4 py-2.5 rounded-xl bg-secondary text-white text-sm font-semibold">
                Verify
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
