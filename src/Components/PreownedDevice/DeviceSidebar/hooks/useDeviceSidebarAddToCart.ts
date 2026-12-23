import { getAuthUser } from "@/utils/getAuthUser";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { fieldsOf } from "@/lib/json";
import { fireCartAdded } from "@/context/CounterContext";
import type { useDeviceSidebarState } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebarState";
import type { useDeviceSidebarSaveToLocalCart } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebarSaveToLocalCart";

type UseDeviceSidebarAddToCartParams = Pick<ReturnType<typeof useDeviceSidebarSaveToLocalCart>, "saveToLocalCart"> & {
  deviceSidebarState: ReturnType<typeof useDeviceSidebarState>;
  listing: unknown;
};

export function useDeviceSidebarAddToCart({ deviceSidebarState, listing, saveToLocalCart }: UseDeviceSidebarAddToCartParams) {
  const {
    buyingNow, setBuyingNow, lst, quantity, router, addingToCart, isAdded, setAddingToCart,
    setIsAdded,
  } = deviceSidebarState;

  const handleBuyNow = async () => {
    if (buyingNow) return;
    setBuyingNow(true);

    try {
      const user = await getAuthUser();
      if (user) {
        const response = await clientFetchAPI(`/customer/carts`, "POST", {
          variant_id: fieldsOf(listing).product_variant_id,
          pre_owned_id: lst?.id,
          quantity,
        });
      } else {
        saveToLocalCart(quantity);
      }
      router.push("/checkout");
    } catch (err) {
      console.error("Buy Now error:", err);
      saveToLocalCart(quantity);
      router.push("/checkout");
    } finally {
      setBuyingNow(false);
    }
  };

  const handleAddToCart = async () => {
    if (addingToCart || isAdded) return;
    setAddingToCart(true);

    try {
      const user = await getAuthUser();

      // F1: guests add to the guest cart instead of being sent to /login
      if (!user) {
        saveToLocalCart(quantity);
        setIsAdded(true);
        fireCartAdded();
        setTimeout(() => setIsAdded(false), 2000);
        return;
      }

      // User is logged in - add to cart via API with complete product details
      const cartPayload = {
        variant_id: lst?.product_variant_id,
        quantity,
        product_id: lst?.product_id,
        product_name: lst?.product_name,
        price: lst?.regular_price || lst?.final_price,
        image: lst?.product_image,
        attributes: lst?.attributes,
      };

      const response = await clientFetchAPI(`/customer/carts`, "POST", {
        variant_id: lst?.product_variant_id,
        pre_owned_id: lst?.id,
        quantity,
      });
      setIsAdded(true);
      fireCartAdded();
      setTimeout(() => setIsAdded(false), 2000);
    } catch (err) {
      console.error("Add to Cart Error:", err);
      // Fallback to local cart on error
      saveToLocalCart(quantity);
      setIsAdded(true);
      fireCartAdded();
      setTimeout(() => setIsAdded(false), 2000);
    } finally {
      setAddingToCart(false);
    }
  };

  return { handleBuyNow, handleAddToCart };
}
