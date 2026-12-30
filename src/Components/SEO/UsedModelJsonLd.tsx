import { absoluteUrl, serializeJsonLd } from "@/lib/seo/jsonLd";
import { rec } from "@/lib/json";
import type { UsedModelStock } from "@/types/components/PreownedDevice/usedModel.types";

interface UsedModelJsonLdProps {
  /** Any unit of the model: they share the name. */
  unit: unknown;
  brand: unknown;
  stock: UsedModelStock;
}

/** One Product for all units of a used model. Left out when nothing is on sale: Google wants an offer. */
export default function UsedModelJsonLd({ unit, brand, stock }: UsedModelJsonLdProps) {
  const product = rec(unit);
  const brandName = rec(brand)?.name;
  if (stock.lowestPrice === null || !product?.product_name) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Used ${String(product.product_name)}`,
    image: absoluteUrl(product.product_image),
    ...(brandName ? { brand: { "@type": "Brand", name: brandName } } : {}),
    itemCondition: "https://schema.org/UsedCondition",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "BDT",
      lowPrice: stock.lowestPrice,
      offerCount: stock.availableCount ?? undefined,
      availability: "https://schema.org/InStock",
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />;
}
