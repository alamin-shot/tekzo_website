import { useEffect } from "react";
import { lockScroll, unlockScroll } from "@/helpers/scrollLock";
import {
  readGuestCartList,
  hasPreOwnedItem,
  incrementOrAddGuestItem,
  writeGuestCart,
} from "@/lib/guestCart";
import { fieldsOf } from "@/lib/json";
import type { GuestCartItem } from "@/types/cart";

interface UseDeviceSidebarSaveToLocalCartParams {
  isOpen: boolean;
  onClose: () => void;
  listing: unknown;
}

export function useDeviceSidebarSaveToLocalCart({ isOpen, onClose, listing }: UseDeviceSidebarSaveToLocalCartParams) {
  useEffect(() => {
    if (isOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => unlockScroll();
  }, [isOpen]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) throw new TypeError("Cannot read properties of undefined (reading 'contains')");
      if (e.target.classList.contains("backdrop")) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const saveToLocalCart = (quantity = 1) => {
    const cart = readGuestCartList("some");
    const item0 = fieldsOf(listing);
    // `id?.toString()` (String() for a non-nullish id)
    const slug = item0.slug || (item0.id === null || item0.id === undefined ? undefined : String(item0.id));

    // Check if pre_owned_id already exists in cart
    const preOwnedExists = hasPreOwnedItem(cart, item0.id);

    // If pre_owned_id already exists, don't add it again
    if (preOwnedExists) {
      return;
    }

    const matchesItem = (item: unknown) => fieldsOf(item).slug === slug && fieldsOf(item).variantId === item0.id;
    incrementOrAddGuestItem(cart, matchesItem, quantity, (): GuestCartItem => ({
        slug: slug,
        variantId: item0.id,
        quantity,
        pre_owned_id: item0.id,
        // same display fields DeviceCard saves, so cart previews can show the device
        productName: item0.product_name || "",
        productImage: item0.product_image || "",
        variantPrice: item0.final_price ?? item0.regular_price ?? 0,
        regularPrice: item0.regular_price ?? item0.final_price ?? 0,
      }));
    writeGuestCart(cart);
  };

  return { saveToLocalCart };
}
