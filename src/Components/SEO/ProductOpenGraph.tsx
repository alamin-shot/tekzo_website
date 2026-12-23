import { productMetaTags } from "@/app/(main)/product/[productDetails]/_components/productMetaTags";

/**
 * Next's metadata API can only write these as name="…", which Meta ignores.
 * React moves <meta> elements into <head>, so they are rendered directly.
 */
export default function ProductOpenGraph({ product }: { product: unknown }) {
  if (!product) return null;
  return productMetaTags(product).map(([property, content]) => <meta key={property} property={property} content={content} />);
}
