import PaymentMethodPicker from "@/Components/Checkout/PaymentMethodPicker";
import BookingPaymentOption from "@/Components/Checkout/BookingPaymentOption";
import AuthorizeUserAddress from "@/Components/Checkout/AuthorizeUserAddress";
import { addressRecipientOf } from "@/helpers/address";
import { nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import CheckoutRecipient from "@/Components/Checkout/CheckoutRecipient";
import GuestAddressForm from "@/Components/Checkout/GuestAddressForm";
import type { useCheckout } from "@/hooks/Checkout/useCheckout";
import { formatNumber } from "@/lib/formatNumber";

interface CheckoutDetailsProps {
  checkout: ReturnType<typeof useCheckout>;
}

export default function CheckoutDetails({ checkout }: CheckoutDetailsProps) {
  const {
    loading, isPaymentMethodLoaded, payTabs, setPaymentMethod, paymentMethod, bookingTotal,
    totalAmount, handlePayOption, payOption, user, setSelectedAddr, setRecipient, errors,
    setErrors, selectedAddr, recipient, recipientErrors, setRecipientErrors, agreed,
    setAgreed, placingOrder, cartItems, isGuestEmailValid, district, area, form,
  } = checkout;

  return (
    <div className={`lg:flex-7 space-y-6 ${loading ? "opacity-60 pointer-events-none" : ""}`}>
      {/* Payment */}
      <PaymentMethodPicker
        isPaymentMethodLoaded={isPaymentMethodLoaded}
        payTabs={payTabs}
        setPaymentMethod={setPaymentMethod}
        paymentMethod={paymentMethod}
      />

      {/* Payment Option — only shown when product has booking amount */}
      {bookingTotal > 0 && (
        <BookingPaymentOption
          bookingTotal={bookingTotal}
          totalAmount={totalAmount}
          handlePayOption={handlePayOption}
          payOption={payOption}
        />
      )}

      {/* Address */}
      {user ? (
        <>
          <AuthorizeUserAddress
            onAddressSelect={(addr: unknown) => {
              setSelectedAddr(addr);
              // Pre-fill the per-order recipient from the address's saved one.
              const saved = addressRecipientOf(addr);
              if (saved) setRecipient((r) => ({ ...r, name: saved.name, phone: saved.phone }));
              if (errors.length > 0) setErrors([]);
            }}
          />
          {nodeOf(rec(selectedAddr) && (
          <CheckoutRecipient
            address={selectedAddr}
            value={recipient}
            errors={recipientErrors}
            onChange={(next) => {
              setRecipient(next);
              setRecipientErrors({});
            }}
          />
          ))}
        </>
      ) : (
        <GuestAddressForm checkout={checkout} />
      )}

      <label className="flex items-start gap-3 cursor-pointer group px-2">
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 w-4 h-4 accent-secondary rounded" />
        <span className="text-xs text-gray-500 leading-relaxed">
          I agree to the <span className="text-secondary underline">Terms and Conditions</span>.
        </span>
      </label>

      <button
        type="submit"
        disabled={placingOrder || cartItems.length === 0 || !agreed || (user ? !rec(selectedAddr)?.id : !isGuestEmailValid || !district || !area || !form.fullName.trim() || !form.street.trim())}
        className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg active:scale-[0.98] transition-all ${
                      cartItems.length === 0 || !agreed || (user ? !rec(selectedAddr)?.id : !isGuestEmailValid || !district || !area || !form.fullName.trim() || !form.street.trim())
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-secondary hover:bg-[#15a084]"
                    }`}
      >
        {placingOrder ? "Placing order…" : <>Place Order — ৳{payOption === "booking" ? formatNumber(bookingTotal) : formatNumber(totalAmount)}</>}
      </button>
    </div>
  );
}
