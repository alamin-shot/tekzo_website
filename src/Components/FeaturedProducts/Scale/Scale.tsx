"use client";

import dynamic from "next/dynamic";
import { ArrowUpDown, LoaderCircle } from "lucide-react";
import Balance from "@/Components/FeaturedProducts/Scale/Balance";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { tiltOf, verdictOf } from "@/helpers/FeaturedProducts/scale.helpers";
import { useFullCompare } from "@/hooks/FeaturedProducts/Scale/useFullCompare";
import { useScale } from "@/hooks/FeaturedProducts/Scale/useScale";
import css from "@/app/styles/featured/scale.module.css";
import type { ScaleSet } from "@/types/components/FeaturedProducts/featuredPage.types";

// Downloaded when somebody swaps a product
const SwapDialog = dynamic(() => import("@/Components/FeaturedProducts/Scale/SwapDialog"), { ssr: false });

const ACTION = "h-[54px] px-7 text-base max-sm:h-12 max-sm:grow max-sm:px-3";

/** "Can't decide? Weigh them.": two products of one type, by their full price. */
export default function Scale({ products, noun, start }: ScaleSet) {
  const { ref, slugs, picking, setPicking, put, isSeen } = useScale({ start });
  const { compare, isBusy } = useFullCompare();
  const [left, right] = slugs.map((slug, side) => products.find((product) => product.slug === slug) ?? start[side]);
  const { lead, figure } = verdictOf(left, right);
  const canSwap = products.length > 2;
  const Icon = isBusy ? LoaderCircle : ArrowUpDown;

  return (
    <section ref={ref} aria-label={`Weigh two ${noun}s by price`} className={css.panel}>
      <div className={css.scene}>
        <div className={css.words}>
          <h2 className="text-[clamp(34px,3.9cqw,72px)] font-bold leading-[1] tracking-[-.035em] text-ink">Can’t decide?<br />Weigh them.</h2>
          <p className="mt-[1cqw] max-w-[21em] text-[clamp(15px,1.12cqw,21px)] leading-snug text-ink max-sm:mt-2">
            {canSwap ? `Drop any two ${noun}s on the scale. The pricier one sinks.` : "The pricier one sinks."}
          </p>
        </div>
        <Balance pair={[left, right]} tilt={isSeen ? tiltOf(left.price, right.price) : 0} swap={canSwap ? setPicking : undefined} />
        <div className={css.result}>
          <p role="status" className="text-ink">
            {lead ? <span className="block text-[clamp(16px,1.1cqw,20px)] leading-tight">{lead}{" "}</span> : null}
            <strong className="mt-1.5 block text-[clamp(30px,2.75cqw,50px)] font-bold leading-none tracking-tight">{figure}</strong>
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 max-sm:mt-4">
            {canSwap ? <button type="button" onClick={() => setPicking(1)} aria-haspopup="dialog" className={`${BUTTON.dark} ${ACTION}`}>Swap a {noun}</button> : null}
            <button type="button" onClick={() => compare([left, right])} aria-busy={isBusy} className={`${BUTTON.icon} ${ACTION} gap-2.5 border-transparent font-medium`}>
              <Icon className={`size-[1.15em] ${isBusy ? "animate-spin" : ""}`} strokeWidth={1.8} aria-hidden />Full compare
            </button>
          </div>
        </div>
      </div>
      {picking !== null ? <SwapDialog products={products} noun={noun} pair={[left, right]} side={picking} turnTo={setPicking} put={put} onClose={() => setPicking(null)} /> : null}
    </section>
  );
}
