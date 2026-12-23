import MiniCartSection from "@/Components/FloatingCart/MiniCartSection";
import type { useFloatingCart } from "@/Components/FloatingCart/hooks/useFloatingCart";
import type { CartPreviewItem } from "@/types/cart";

interface MiniCartPanelProps {
  floatingCart: ReturnType<typeof useFloatingCart>;
  open: boolean;
  shown: CartPreviewItem[];
  handleRemove: (item: CartPreviewItem) => void;
  more: number;
  subtotal: number;
  cartHref: "/checkout" | "/dashboard/my-bag";
}

export default function MiniCartPanel({
  floatingCart,
  open,
  shown,
  handleRemove,
  more,
  subtotal,
  cartHref,
}: MiniCartPanelProps) {

  return (
    <MiniCartSection
      floatingCart={floatingCart}
      open={open}
      shown={shown}
      handleRemove={handleRemove}
      more={more}
      subtotal={subtotal}
      cartHref={cartHref}
    />
  );
}
