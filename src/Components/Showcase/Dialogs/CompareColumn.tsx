import { X } from "lucide-react";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import ProductAction from "@/Components/Showcase/Actions/ProductAction";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { productHref, statusText, taka } from "@/helpers/Showcase/showcaseText.helpers";
import { useCompareTray } from "@/stores/compareTray.store";
import css from "@/app/styles/showcase/dialog.module.css";
import tint from "@/app/styles/showcase/tint.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface CompareColumnProps extends ShowcaseProductProps {
  /** The highest price of the list: the full width of a price bar. */
  highest: number;
  onLeave: () => void;
}

export default function CompareColumn({ product, highest, onLeave }: CompareColumnProps) {
  const remove = useCompareTray((s) => s.remove);
  const { name, price, status, category, points } = product;
  return (
    <li className={`flex min-w-0 flex-col ${tint[product.tint]}`}>
      <div className="relative aspect-[5/4] overflow-hidden rounded-[30px] bg-(--tint) max-sm:rounded-2xl">
        <div className="absolute left-1/2 top-1/2 aspect-square h-[80%] max-w-[80%] -translate-x-1/2 -translate-y-1/2"><ProductPhoto product={product} alt="" sizes="(max-width: 767px) 45vw, 400px" /></div>
        <button type="button" onClick={() => remove(product.slug)} aria-label={`Remove ${name}`} className={`${BUTTON.icon} absolute right-3.5 top-3.5 size-11 border-transparent max-sm:right-1.5 max-sm:top-1.5`}>
          <X className="size-4.5" strokeWidth={1.8} aria-hidden />
        </button>
      </div>
      <h3 className="mt-6 text-2xl font-medium leading-tight text-ink max-xl:text-lg max-sm:mt-3 max-sm:text-sm">
        <PreFetchLink href={productHref(product)} prefetch={false} onClick={onLeave} className="line-clamp-2 hover:text-secondary">{name}</PreFetchLink>
      </h3>
      <div className="mt-auto pt-4">
        <p className="relative isolate flex h-[58px] items-center gap-2.5 overflow-hidden rounded-2xl bg-[#e9efee] px-4 max-sm:h-11 max-sm:gap-1.5 max-sm:rounded-xl max-sm:px-2.5">
          {price ? <span aria-hidden className={`${css.bar} -z-10`} style={{ right: `${100 - Math.max(12, (price / highest) * 100)}%` }} /> : null}
          <span className="text-[26px] font-bold leading-none tracking-tight text-ink max-xl:text-xl max-sm:text-base">{price ? taka(price) : "No price yet"}</span>
          {price && status === "soon" ? <span className="text-base leading-none text-ink max-sm:text-[11px]">expected</span> : null}
        </p>
        <ul className="mb-3.5 mt-2.5 divide-y divide-ink/10 text-lg text-ink max-xl:text-base max-sm:text-sm">
          {[statusText(product), category || "–", points ? `Earn ${points} points` : "No points"].map((fact) => <li key={fact} className="truncate py-2.5 max-sm:py-1.5">{fact}</li>)}
        </ul>
        <ProductAction product={product} single className="h-14 w-full px-4 text-lg max-xl:text-base max-sm:h-11 max-sm:px-2 max-sm:text-xs" />
      </div>
    </li>
  );
}
