"use client";

import { createPortal } from "react-dom";
import type { CartModalProps } from "@/types/props/product";
import CartModalContent from "@/Components/ReuseableComponent/CartModal/CartModalContent";
import { useCartModal } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModal";

export default function CartModal({
  isModalOpen,
  setIsModalOpen,
  name,
  currentPrice,
  image,
  slug,
}: CartModalProps) {
  const { mounted, ...content } = useCartModal({ slug, name, isModalOpen, setIsModalOpen, image, currentPrice });

  if (!mounted) return null;
  return createPortal(<CartModalContent {...content} />, document.body);
}
