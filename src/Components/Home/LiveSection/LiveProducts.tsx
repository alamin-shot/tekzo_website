"use client";

import LiveProductModal from "./LiveProductModal";
import type { LiveProductsProps } from "@/types/props/home";
import { keyFrom } from "@/lib/render";
import { ProductCard } from "@/Components/Home/LiveSection/LiveProducts/ProductCard";
import { useLiveProducts } from "@/Components/Home/LiveSection/LiveProducts/hooks/useLiveProducts";

export default function LiveProducts({ reels = [] }: LiveProductsProps) {
  const { products, openModal, modalOpen, setModalOpen, activeIndex } = useLiveProducts({ reels });

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {products.map((product, i) => (
          <ProductCard
            key={keyFrom(product.id)}
            product={product}
            onClick={() => openModal(i)}
          />
        ))}
      </div>
      <LiveProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        products={reels}
        initialIndex={activeIndex}
      />
    </>
  );
}
