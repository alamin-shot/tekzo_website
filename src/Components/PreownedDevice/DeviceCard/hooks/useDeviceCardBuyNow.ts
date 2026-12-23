import { getAuthUser } from "@/utils/getAuthUser";
import clientFetchAPI from "@/utils/clientFetchAPI";
import type { useDeviceCardState } from "@/Components/PreownedDevice/DeviceCard/hooks/useDeviceCardState";
import type { JsonRecord } from "@/types/json";
import type { useDeviceCardSaveToLocalCart } from "@/Components/PreownedDevice/DeviceCard/hooks/useDeviceCardSaveToLocalCart";

type UseDeviceCardBuyNowParams = Pick<
  ReturnType<typeof useDeviceCardState>,
  | "buyingNow" | "setBuyingNow" | "router"
> & Pick<ReturnType<typeof useDeviceCardSaveToLocalCart>, "saveToLocalCart"> & {
  lst: JsonRecord | undefined;
};

export function useDeviceCardBuyNow({ buyingNow, setBuyingNow, lst, saveToLocalCart, router }: UseDeviceCardBuyNowParams) {
  const handleBuyNow = async () => {
    if (buyingNow) return;
    setBuyingNow(true);

    try {
      const user = await getAuthUser();
      if (user) {
        const cartPayload = {
          variant_id: lst?.product_variant_id,
          pre_owned_id: lst?.id,
          quantity: 1,
          ...(lst?.booking_amount
            ? { booking_amount: lst.booking_amount }
            : {}),
          ...(lst?.purchase_point
            ? { purchase_point: lst.purchase_point }
            : {}),
        };
        await clientFetchAPI(`/customer/carts`, "POST", cartPayload);
      } else {
        saveToLocalCart(1);
      }
      router.push("/checkout");
    } catch (err) {
      console.error("Buy Now error:", err);
      saveToLocalCart(1);
      router.push("/checkout");
    } finally {
      setBuyingNow(false);
    }
  };

  return { handleBuyNow };
}
