import { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";
import { useRouter } from "next/navigation";
import { useCheckoutSettings } from "@/Components/Checkout/hooks/useCheckoutSettings";
import { useCheckoutLocations } from "@/Components/Checkout/hooks/useCheckoutLocations";
import { useCheckoutPayment } from "@/Components/Checkout/hooks/useCheckoutPayment";
import { useCheckoutCoupon } from "@/Components/Checkout/hooks/useCheckoutCoupon";
import { useCheckoutCart } from "@/Components/Checkout/hooks/useCheckoutCart";
import { useCheckoutCartActions } from "@/Components/Checkout/hooks/useCheckoutCartActions";
import { useCheckoutOtp } from "@/Components/Checkout/hooks/useCheckoutOtp";
import { useCheckoutPayload } from "@/Components/Checkout/hooks/useCheckoutPayload";
import { useCheckoutSubmit } from "@/Components/Checkout/hooks/useCheckoutSubmit";
import { useCheckoutTotals } from "@/Components/Checkout/hooks/useCheckoutTotals";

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
