import { RotateCcw } from "lucide-react";
import ProductAction from "@/Components/Showcase/Actions/ProductAction";
import PriceLine from "@/Components/Showcase/Cards/PriceLine";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { BUTTON } from "@/data/Showcase/showcase.data";
import css from "@/app/styles/new-arrival/picks.module.css";
import tint from "@/app/styles/showcase/tint.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

export default function PickWinner({ product, onRestart }: ShowcaseProductProps & { onRestart: () => void }) {
  return (
    <div className={`${css.choice} ${tint[product.tint]} flex min-w-0 grow items-center gap-6 rounded-[30px] p-6 max-sm:gap-3 max-sm:rounded-3xl max-sm:p-4`}>
      <span className="relative aspect-square w-[42%] shrink-0"><ProductPhoto product={product} alt="" sizes="(max-width: 767px) 40vw, 270px" /></span>
      <div className="min-w-0 grow">
        <p className="text-sm font-medium text-ink">Your best match</p>
        <p className="mb-3 mt-1 line-clamp-3 text-2xl font-semibold leading-tight text-ink max-xl:text-lg max-sm:text-base">{product.name}</p>
        <PriceLine product={product} size="text-[26px] max-sm:text-lg" />
        <ProductAction product={product} className="mt-5 h-[50px] w-full px-4 text-base max-sm:mt-3 max-sm:h-11 max-sm:text-sm" />
        <button type="button" onClick={onRestart} className={`${BUTTON.icon} mt-2 h-11 w-full gap-2 border-transparent text-sm font-medium`}><RotateCcw className="size-4" aria-hidden />Start again</button>
      </div>
    </div>
  );
}
