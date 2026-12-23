import { useState, useRef } from "react";
import type { JsonRecord } from "@/types/json";
import { useCheckoutPreload } from "@/context/CheckoutPreloadContext";
import type { CheckoutRecipientState, CheckoutRecipientProps } from "@/types/address";
import type { CheckoutForm } from "@/types/props/checkout";
import { DEFAULT_CHECKOUT_BANNER } from "@/Components/Checkout/hooks/useCheckoutState.data";
export { DEFAULT_CHECKOUT_BANNER } from "@/Components/Checkout/hooks/useCheckoutState.data";

export function useCheckoutState() {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [payOption, setPayOption] = useState("total");
  const [isPaymentMethodLoaded, setIsPaymentMethodLoaded] = useState(false);
  const [cartItems, setCartItems] = useState<JsonRecord[]>([]);
  const [apiBookingTotal, setApiBookingTotal] = useState(0);

  // Track if we've initialized payment method based on booking amount
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState<unknown>("");
  const [otpCountdown, setOtpCountdown] = useState(0);
  // Whether guests must verify their phone by SMS OTP (switched off on the API
  // while SMS delivery is broken). Required until the API says otherwise.
  const [otpRequired, setOtpRequired] = useState(true);
  const phoneReady = otpVerified || !otpRequired;
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  // Dynamic Location States
  const [districtsList, setDistrictsList] = useState<unknown>([]);
  const [areasList, setAreasList] = useState<unknown>([]);
  const [district, setDistrict] = useState<unknown>(""); // ID
  const [area, setArea] = useState<unknown>(""); // ID
  const [districtSearch, setDistrictSearch] = useState<unknown>(""); // Text
  const [areaSearch, setAreaSearch] = useState<unknown>(""); // Text
  const [showDistList, setShowDistList] = useState(false);
  const [showAreaList, setShowAreaList] = useState(false);
  const [isAreasLoading, setIsAreasLoading] = useState(false);

  const distRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);

  const [agreed, setAgreed] = useState(true);
  const [errors, setErrors] = useState<unknown[]>([]);
  const [emailError, setEmailError] = useState("");
  // Fetched by checkout/layout on the server; available on full loads and client-side navigation alike.
  const preload = useCheckoutPreload();
  const bannerImage = preload.banner || DEFAULT_CHECKOUT_BANNER;
  const preloadedCompanySetting = preload.companySetting || null;
  const [fetchedCompanySetting, setFetchedCompanySetting] = useState<unknown>(null);
  // Fresh settings from the API win over the copy the layout preloaded.
  const companySetting = fetchedCompanySetting || preloadedCompanySetting;
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingId, setDeletingId] = useState<unknown>(null);
  const [user, setUser] = useState<unknown>(null);
  const [selectedAddr, setSelectedAddr] = useState<unknown>("");
  // Per-order "send to someone else" (signed-in checkout only).
  const [recipient, setRecipient] = useState<CheckoutRecipientState>({ enabled: false, name: "", phone: "" });
  const [recipientErrors, setRecipientErrors] = useState<CheckoutRecipientProps["errors"]>({});
  const [discount, setDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState<unknown>("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  // True from the first frame of a Place Order click until the request
  // settles: disables the button (no double orders) and shows progress.
  const [placingOrder, setPlacingOrder] = useState(false);
  const [couponError, setCouponError] = useState<unknown>("");
  const [note, setNote] = useState("");

  const [form, setForm] = useState<CheckoutForm>({
    email: "",
    phone: "",
    fullName: "",
    street: "",
    secondaryPhone: "",
    newsletter: false,
    thana: "",
    postcode: "",
  });

  return {
    otpCountdown, setOtpCountdown, setOtpRequired, setFetchedCompanySetting, distRef,
    setShowDistList, areaRef, setShowAreaList, setDistrictsList, district,
    setIsAreasLoading, setAreasList, setDistrict, setDistrictSearch, setArea,
    setAreaSearch, setForm, cartItems, payOption, setEmailError, errors, setErrors,
    setPayOption, paymentMethod, setPaymentMethod, form, couponCode, user,
    setCouponLoading, setCouponError, setDiscount, setCouponApplied, setCouponCode,
    loading, isPaymentMethodLoaded, apiBookingTotal, setIsPaymentMethodLoaded, setUser,
    setCartItems, setApiBookingTotal, setLoading, setIsDeleting, setDeletingId,
    couponApplied, setOtpError, setIsSendingOtp, setOtpSent, otpInput, setOtpVerified,
    area, agreed, note, selectedAddr, recipient, otpRequired, setRecipientErrors,
    placingOrder, setPlacingOrder, areasList, discount, companySetting, bannerImage,
    setSelectedAddr, setRecipient, recipientErrors, emailError, otpVerified, isSendingOtp,
    otpSent, otpError, setOtpInput, phoneReady, districtSearch, showDistList,
    districtsList, areaSearch, isAreasLoading, showAreaList, setNote, setAgreed,
    couponLoading, couponError, deletingId, isDeleting,
  };
}
