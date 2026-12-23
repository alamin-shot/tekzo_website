import { useCheckoutState } from "@/hooks/Checkout/useCheckoutState";
import { useRouter } from "next/navigation";
import { useCheckoutSettings } from "@/hooks/Checkout/useCheckoutSettings";
import { useCheckoutLocations } from "@/hooks/Checkout/useCheckoutLocations";
import { useCheckoutPayment } from "@/hooks/Checkout/useCheckoutPayment";
import { useCheckoutCoupon } from "@/hooks/Checkout/useCheckoutCoupon";
import { useCheckoutCart } from "@/hooks/Checkout/useCheckoutCart";
import { useCheckoutCartActions } from "@/hooks/Checkout/useCheckoutCartActions";
import { useCheckoutOtp } from "@/hooks/Checkout/useCheckoutOtp";
import { useCheckoutPayload } from "@/hooks/Checkout/useCheckoutPayload";
import { useCheckoutSubmit } from "@/hooks/Checkout/useCheckoutSubmit";
import { useCheckoutTotals } from "@/hooks/Checkout/useCheckoutTotals";

export function useCheckout() {
  const checkoutState = useCheckoutState();
  const {
    otpCountdown, setOtpCountdown, setOtpRequired, setFetchedCompanySetting, distRef,
    setShowDistList, areaRef, setShowAreaList, district, setDistrictSearch, setAreaSearch,
    cartItems, payOption, errors, setErrors, paymentMethod, setPaymentMethod, form,
    couponCode, user, setCouponCode, loading, isPaymentMethodLoaded, couponApplied,
    otpInput, area, agreed, note, selectedAddr, recipient, otpRequired, setRecipientErrors,
    placingOrder, areasList, discount, bannerImage, setSelectedAddr, setRecipient,
    recipientErrors, emailError, otpVerified, isSendingOtp, otpSent, otpError, setOtpInput,
    phoneReady, districtSearch, showDistList, districtsList, areaSearch, isAreasLoading,
    showAreaList, setNote, setAgreed, couponLoading, couponError, deletingId, isDeleting,
  } = checkoutState;

  const router = useRouter();

  useCheckoutSettings({ otpCountdown, setOtpCountdown, setOtpRequired, setFetchedCompanySetting });

  const { handleDistrictSelect, handleAreaSelect } = useCheckoutLocations({ checkoutState, district });

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  };

  const { bookingTotal, payTabs, handlePayOption, handleChange } = useCheckoutPayment({ checkoutState, validateEmail });

  const { toGuestCouponLine, guestCouponIdentity, handleRemoveCoupon, handleApplyCoupon } = useCheckoutCoupon({ checkoutState, validateEmail });

  const { reloadCartData } = useCheckoutCart({ checkoutState });

  const { handleDeleteItem, handleChangeQty } = useCheckoutCartActions({ checkoutState, toGuestCouponLine, guestCouponIdentity, reloadCartData });

  const { handleSendOtp, handleVerifyOtp } = useCheckoutOtp({ checkoutState });

  const { buildCheckoutPayload } = useCheckoutPayload({ checkoutState, bookingTotal });

  const { handleSubmit } = useCheckoutSubmit({ checkoutState, validateEmail, buildCheckoutPayload, router });

  const {
    supportPhone, cleanPhone, totalAmount, isGuestEmailValid, subtotal, careTotal,
    shippingCharge,
  } = useCheckoutTotals({ checkoutState, validateEmail });

  return {
    cartItems, bannerImage, loading, supportPhone, cleanPhone, errors, user, handleSubmit,
    isPaymentMethodLoaded, payTabs, setPaymentMethod, paymentMethod, bookingTotal,
    totalAmount, handlePayOption, payOption, setSelectedAddr, setRecipient, setErrors,
    selectedAddr, recipient, recipientErrors, setRecipientErrors, form, handleChange,
    emailError, otpVerified, otpRequired, handleSendOtp, otpCountdown, isSendingOtp,
    otpSent, otpError, otpInput, setOtpInput, handleVerifyOtp, phoneReady, distRef,
    districtSearch, setShowDistList, setDistrictSearch, showDistList, districtsList,
    handleDistrictSelect, areaRef, district, areaSearch, isAreasLoading, setShowAreaList,
    setAreaSearch, showAreaList, areasList, handleAreaSelect, note, setNote, agreed,
    setAgreed, placingOrder, isGuestEmailValid, area, couponCode, setCouponCode,
    couponApplied, handleRemoveCoupon, handleApplyCoupon, couponLoading, discount,
    couponError, deletingId, handleDeleteItem, isDeleting, handleChangeQty, subtotal,
    careTotal, shippingCharge,
  };
}
