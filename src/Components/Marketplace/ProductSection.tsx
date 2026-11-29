import DeviceCard from "@/Components/PreownedDevice/DeviceCard";
import type { MarketplaceProductSectionProps } from "@/types/props/product";
import { mapList } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import SeeAllLink from "@/Components/ReuseableComponent/SeeAllLink";

// Server Component - No "use client" directive
export default function ProductSection({ title, products, slug }: MarketplaceProductSectionProps) {
  return (
    <section className="mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">
          {nodeOf(title)}
        </h2>
        <SeeAllLink href={`/used-device/${String(slug)}`} />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 2xl:gap-6">
        {mapList(products, (product) => (
          <DeviceCard
            key={idKey(product)}
            listing={product}
            from="marketplace"
            className="h-full"
          />
        ))}
      </div>
    </section>
  );
}
