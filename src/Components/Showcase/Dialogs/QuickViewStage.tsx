import BrandWord from "@/Components/Showcase/Dialogs/BrandWord";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import TiltArea from "@/Components/Showcase/TiltArea";
import css from "@/app/styles/showcase/dialog.module.css";
import tint from "@/app/styles/showcase/tint.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

export default function QuickViewStage({ product }: ShowcaseProductProps) {
  return (
    <TiltArea className="shrink-0 md:w-[54%]">
      <div data-tilt className={`relative h-full overflow-hidden rounded-[44px] bg-(--tint) max-md:aspect-[4/3] max-md:rounded-[28px] md:min-h-[520px] ${tint[product.tint]}`}>
        <BrandWord brand={product.brand} />
        <span className={css.floor} aria-hidden />
        <div className={css.product}><span className={css.tilt}><ProductPhoto product={product} sizes="(max-width: 767px) 80vw, 560px" eager /></span></div>
        <span aria-hidden className="absolute bottom-[4%] left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-2.5 text-sm font-medium leading-none text-ink pointer-fine:block motion-reduce:hidden">
          Move your cursor to tilt
        </span>
      </div>
    </TiltArea>
  );
}
