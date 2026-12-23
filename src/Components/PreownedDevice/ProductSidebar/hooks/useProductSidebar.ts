import { useRouter } from "next/navigation";
import { useState } from "react";
import { lengthStrict, itemAt, fieldsOf } from "@/lib/json";
import {
  readGuestCartList,
  incrementOrAddGuestItem,
  writeGuestCart,
} from "@/lib/guestCart";
import type { GuestCartItem } from "@/types/cart";
import { getAuthUser } from "@/utils/getAuthUser";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { fireCartAdded } from "@/context/CounterContext";

interface UseProductSidebarParams {
  products: unknown;
}

export function useProductSidebar({ products }: UseProductSidebarParams) {
    const router = useRouter();
    const [selectedProduct, setSelectedProduct] = useState<unknown>(null);
    const [addingToCart, setAddingToCart] = useState(false);
    const [isAdded, setIsAdded] = useState(false);
    const [buyingNow, setBuyingNow] = useState(false);
    const quantity = 1;

    // Set first product as selected by default
    useState(() => {
      if (products && Number(lengthStrict(products)) > 0) {
        setSelectedProduct(itemAt(products, 0));
      }
    });

    const saveToLocalCart = (quantity = 1) => {
      if (!selectedProduct) return;
      const cart = readGuestCartList("findIndex");
      const sp = fieldsOf(selectedProduct);
      // Use product.id as slug if slug doesn't exist (for pre-owned products)
      const slug = sp.slug || (sp.id === null || sp.id === undefined ? undefined : String(sp.id));
      const matchesItem = (item: unknown) => fieldsOf(item).slug === slug && fieldsOf(item).variantId === sp.id;
      incrementOrAddGuestItem(cart, matchesItem, quantity, (): GuestCartItem => ({
  }));
      writeGuestCart(cart);
    };

    const handleBuyNow = async () => {
      if (buyingNow || !selectedProduct) return;
      setBuyingNow(true);

      try {
        const user = await getAuthUser();
        if (user) {
          await clientFetchAPI(`/customer/carts`, "POST", {
            variant_id: fieldsOf(selectedProduct).id,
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
      if (addingToCart || isAdded || !selectedProduct) return;
      setAddingToCart(true);

      try {
        const user = await getAuthUser();
        if (user) {
          await clientFetchAPI(`/customer/carts`, "POST", {
            variant_id: fieldsOf(selectedProduct).id,
            quantity,
          });
          setIsAdded(true);
          fireCartAdded();
          setTimeout(() => setIsAdded(false), 2000);
        } else {
          // F1: guests add to the guest cart instead of being sent to /login
          saveToLocalCart(1);
          setIsAdded(true);
          fireCartAdded();
          setTimeout(() => setIsAdded(false), 2000);
        }
      } catch (err) {
        console.error("Add to Cart Error:", err);
      } finally {
        setAddingToCart(false);
      }
    };
}
