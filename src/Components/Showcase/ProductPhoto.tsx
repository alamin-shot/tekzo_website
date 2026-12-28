import Image from "next/image";
import { photoStyle } from "@/helpers/Shop/Offer/photoShape.helpers";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

interface ProductPhotoProps {
  product: Pick<ShowcaseProduct, "photo" | "shape" | "name">;
  sizes: string;
  /** "" when the name is already beside the photo. */
  alt?: string;
  /** Loads with the page; only for photos on the first screen. */
  eager?: boolean;
}

/** A photo sized so the product itself, without the empty edges around it, fills a square place. */
export default function ProductPhoto({ product, sizes, alt = product.name, eager = false }: ProductPhotoProps) {
  const { photo, shape } = product;
  return (
    <span className="absolute block" style={photoStyle(shape)}>
      <Image src={photo} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} draggable={false} className={`object-contain ${shape.cutout ? "" : "rounded-2xl"}`} />
    </span>
  );
}
