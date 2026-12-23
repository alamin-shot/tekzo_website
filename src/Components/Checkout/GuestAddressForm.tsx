import GuestContactFields from "@/Components/Checkout/GuestContactFields";
import { labelClass, inputClass } from "@/Components/Checkout/checkoutStyles";
import GuestLocationFields from "@/Components/Checkout/GuestLocationFields";
import { inputValue } from "@/lib/render";
import CheckoutRecipient from "@/Components/Checkout/CheckoutRecipient";
import type { useCheckout } from "@/Components/Checkout/hooks/useCheckout";

interface GuestAddressFormProps {
  checkout: ReturnType<typeof useCheckout>;
}

export default function GuestAddressForm({ checkout }: GuestAddressFormProps) {
  const {
    otpError, phoneReady, form, handleChange, recipient, recipientErrors, setRecipient,
    setRecipientErrors, note, setNote,
  } = checkout;

  return (
    <>
      <GuestContactFields checkout={checkout} otpError={otpError} />

      <div className={`bg-dark rounded-2xl p-7 border border-gray-100 shadow-sm ${!phoneReady ? "opacity-50 pointer-events-none" : ""}`}>
        <p className={labelClass}>Delivery</p>

        <div className="mb-4">
          <label className={labelClass}>Full Name *</label>
          <input type="text" name="fullName" placeholder="Enter Your Full Name" value={form.fullName} onChange={handleChange} className={inputClass} />
        </div>

        <GuestLocationFields checkout={checkout} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>Thana </label>
            <input type="text" name="thana" placeholder="Enter Your Thana" value={inputValue(form.thana)} readOnly className={inputClass + " bg-gray-100"} />
          </div>
          <div>
            <label className={labelClass}>Postcode </label>
            <input type="text" name="postcode" placeholder="Enter Your Postcode" value={inputValue(form.postcode)} readOnly className={inputClass + " bg-gray-100"} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Street Address *</label>
          <input type="text" name="street" placeholder="Street Address" value={form.street} onChange={handleChange} className={inputClass} />
        </div>

        {/* Send to someone else: the buyer stays in Full Name / Phone */}
        <CheckoutRecipient
          embedded
          self={form.fullName.trim() || form.phone.trim() ? { name: form.fullName.trim(), phone: form.phone.trim() } : null}
          value={recipient}
          errors={recipientErrors}
          onChange={(next) => {
            setRecipient(next);
            setRecipientErrors({});
          }}
        />
      </div>
      <div className="bg-dark rounded-2xl p-7 border border-gray-100 shadow-sm">
        <div className="flex gap-1">
          <label className={labelClass}>note</label> <span className="capitalize text-[11px] tracking-widest  text-gray-400">(optional)</span>
        </div>
        <textarea
          name="note"
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full min-h-25 lg:min-h-30 border border-gray-100 resize-none outline-0 rounded-2xl p-4 text-sm text-gray-700"
          placeholder="Write a note..."
        ></textarea>
      </div>
    </>
  );
}
