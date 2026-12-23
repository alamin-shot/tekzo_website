import type { useFloatingCart } from "@/Components/FloatingCart/hooks/useFloatingCart";
import type { CartPreviewItem } from "@/types/cart";

export interface MiniCartSectionProps {
  floatingCart: ReturnType<typeof useFloatingCart>;
  open: boolean;
  shown: CartPreviewItem[];
  handleRemove: (item: CartPreviewItem) => void;
  more: number;
  subtotal: number;
  cartHref: "/checkout" | "/dashboard/my-bag";
}
