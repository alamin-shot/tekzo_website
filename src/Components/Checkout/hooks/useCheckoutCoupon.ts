import type { CheckoutCartLine,GuestCouponCartEntry } from "@/types/props/checkout";
import type { JsonRecord } from "@/types/json";
import { rec,requireString,errMessage } from "@/lib/json";
import clientFetchAPI from "@/utils/clientFetchAPI";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

interface UseCheckoutCouponParams {
  checkoutState: ReturnType<typeof useCheckoutState>;
  validateEmail: (email: string) => boolean;
}

export function useCheckoutCoupon({ checkoutState, validateEmail }: UseCheckoutCouponParams) {
  const {
    form, couponCode, user, setCouponLoading, setCouponError, cartItems, setDiscount,
    setCouponApplied, setCouponCode,
  } = checkoutState;

  // A guest cart line as the coupon quote prices it: the same product, variant, quantity,
  // pre-owned unit and Tekzo Care the order will carry, so the quote matches the order.
  const toGuestCouponLine = (item: CheckoutCartLine | JsonRecord): GuestCouponCartEntry => {
    const line = rec(item);
    const entry: GuestCouponCartEntry = {
      product_id: line?.productId || line?.product_id || rec(line?.variant)?.product_id,
      product_variant_id: line?.productVariantId || line?.product_variant_id || rec(line?.variant)?.id || line?.variantId,
      quantity: Number(line?.quantity) || 1,
    };
    if (line?.pre_owned_id) entry.pre_owned_id = line.pre_owned_id;
    const careId = line?.tekzoCareId || line?.care_id;
    if (careId) entry.care_id = careId;
    return entry;
  };

  // Lets the API refuse a coupon this guest (by email or phone) has already used, at quote time.
  const guestCouponIdentity = () => ({
    ...(form.email.trim() && validateEmail(form.email) ? { email: form.email.trim() } : {}),
    ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
  });

  const handleApplyCoupon = async () => {
    if (!requireString(couponCode).trim()) return;
    if (!user) {
      setCouponLoading(true);
      setCouponError("");
      try {
        const guestCarts = cartItems.map((item) => {
          return toGuestCouponLine(item);
        });
        const res = await clientFetchAPI("/customer/gust-check-coupon", "POST", {
          coupon_code: requireString(couponCode).trim(),
          carts: guestCarts,
          ...guestCouponIdentity(),
        });
        const discountAmount = Number(rec(rec(res)?.data)?.discount_amount || 0);
        setDiscount(discountAmount);
        setCouponApplied(true);
        localStorage.setItem("guestCouponCode", requireString(couponCode).trim());
        localStorage.setItem("guestCouponDiscount", String(discountAmount));
      } catch (err) {
        setCouponError(errMessage(err) || "Invalid coupon code.");
        setCouponApplied(false);
        setDiscount(0);
      } finally {
        setCouponLoading(false);
      }
      return;
    }
    setCouponLoading(true);
    setCouponError("");
    try {
      const res = await clientFetchAPI("/customer/apply-coupon", "POST", {
        code: requireString(couponCode).trim(),
      });
      setDiscount(Number(rec(rec(res)?.data)?.discount_amount || 0));
      setCouponApplied(true);
    } catch (err) {
      setCouponError(errMessage(err) || "Invalid coupon code.");
      setCouponApplied(false);
      setDiscount(0);
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = async () => {
    setCouponCode("");
    setCouponApplied(false);
    setCouponError("");
    setDiscount(0);
    localStorage.removeItem("guestCouponCode");
    localStorage.removeItem("guestCouponDiscount");
    if (user) {
      try {
        await clientFetchAPI("/customer/remove-coupon", "DELETE", {});
      } catch (_) {}
    }
  };

  return { toGuestCouponLine, guestCouponIdentity, handleRemoveCoupon, handleApplyCoupon };
}
