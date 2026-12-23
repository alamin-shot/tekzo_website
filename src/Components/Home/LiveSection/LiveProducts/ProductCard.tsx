import type { ReelCardProps } from "@/types/props/home";
import { isVideoUrl } from "@/Components/Home/LiveSection/LiveProducts/liveProducts.helpers";
import { str } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { useProductCard } from "@/Components/Home/LiveSection/LiveProducts/ProductCard/hooks/useProductCard";
import ProductCardPanel from "@/Components/Home/LiveSection/LiveProducts/ProductCard/ProductCardPanel";

export function ProductCard({ product, onClick }: ReelCardProps) {
  const { videoRef } = useProductCard({ product });

  return (
    <div
      className="group relative flex flex-col cursor-pointer"
      onClick={onClick}
    >
      <div className="relative w-full aspect-[3/5] rounded-t-2xl lg:rounded-t-4xl overflow-hidden  z-0">
        {isVideoUrl(product.videoLink) ? (
          <video
            ref={videoRef}
            src={str(product.videoLink)}
            muted
            preload="metadata"
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover lg:transition-transform lg:duration-700 lg:group-hover:scale-110"
          >
            <track kind="captions" srcLang="bn" />
          </video>
        ) : (
          <Image
            src={mediaSrc(product.videoLink || product.image || "/placeholder.jpg")}
            alt={str(product.name) ?? ""}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
      </div>

      <ProductCardPanel product={product} />
    </div>
  );
}
