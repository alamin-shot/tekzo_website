import { rec } from "@/lib/json";
import type { ChangeEvent } from "react";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

interface UseCheckoutPaymentParams {
  checkoutState: ReturnType<typeof useCheckoutState>;
  validateEmail: (email: string) => boolean;
}

export function useCheckoutPayment({ checkoutState, validateEmail }: UseCheckoutPaymentParams) {
  const {
    cartItems, payOption, setForm, setEmailError, errors, setErrors, setPayOption,
    paymentMethod, setPaymentMethod,
  } = checkoutState;

  // Calculate booking total dynamically based on current cart quantities
  const bookingTotal = cartItems.reduce((sum, item) => sum + Number(item.bookingAmount || rec(item.product)?.booking_amount || 0) * Number(item.quantity), 0);

  // COD disabled when booking amount only is selected
  const payTabs = [
    {
      id: "cod",
      label: "Cash on Delivery",
      disabled: bookingTotal > 0 ? true : payOption === "booking",
    },
    { id: "online", label: "SSL COMMERZ", image: "/ssl-commarz-icon.png" },
    { id: "bkash", label: "bKash", image: "/ecommerce-brand-logo/bkash.svg" },
  ];

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const updatedValue = type === "checkbox" ? checked : value;
    setForm((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    if (name === "email") {
      const trimmedEmail = value.trim();
      if (!trimmedEmail) {
        setEmailError("Email is required.");
      } else if (!validateEmail(trimmedEmail)) {
        setEmailError("Please enter a valid email address.");
      } else {
        setEmailError("");
      }
    }

    if (errors.length > 0) setErrors([]);
  };

  const handlePayOption = (option: string) => {
    setPayOption(option);
    if (option === "booking" && paymentMethod === "cod") {
      setPaymentMethod("online");
    }
  };

  return { bookingTotal, payTabs, handlePayOption, handleChange };
}
