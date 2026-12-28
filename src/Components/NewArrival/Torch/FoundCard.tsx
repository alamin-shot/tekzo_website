import ProductAction from "@/Components/Showcase/Actions/ProductAction";
import PriceLine from "@/Components/Showcase/Cards/PriceLine";
import css from "@/app/styles/new-arrival/torch.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

export default function FoundCard({ product }: ShowcaseProductProps) {
  return (
    <div className={`${css.card} rounded-[28px] bg-white p-5.5 shadow-[0_18px_40px_rgb(0_0_0/.35)] max-sm:flex max-sm:items-center max-sm:gap-3 max-sm:rounded-3xl max-sm:p-3.5`}>
      <div className="min-w-0 grow">
        <p className="text-[15px] font-medium leading-tight text-secondary max-sm:text-xs">You found it</p>
        <p className="mb-2 mt-1 line-clamp-2 text-2xl font-medium leading-tight text-ink max-lg:text-lg max-sm:line-clamp-1 max-sm:text-base">{product.name}</p>
        <PriceLine product={product} size="text-[22px] max-sm:text-lg" />
      </div>
      <ProductAction product={product} className="mt-5 h-12 w-full px-5 text-base max-sm:mt-0 max-sm:h-11 max-sm:w-auto max-sm:shrink-0 max-sm:text-sm" />
    </div>
  );
}
