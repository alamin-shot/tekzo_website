"use client";

import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import ProductAction from "@/Components/Showcase/Actions/ProductAction";
import SaveButton from "@/Components/Showcase/Actions/SaveButton";
import PriceLine from "@/Components/Showcase/Cards/PriceLine";
import DialogFrame from "@/Components/Showcase/Dialogs/DialogFrame";
import QuickViewFacts from "@/Components/Showcase/Dialogs/QuickViewFacts";
import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { productHref } from "@/helpers/Showcase/showcaseText.helpers";
import { useGrabParty } from "@/hooks/FeaturedProducts/Claw/useGrabParty";
import css from "@/app/styles/featured/grab.module.css";
import dialog from "@/app/styles/showcase/dialog.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

const ACTION = "h-[66px] w-full px-6 text-lg max-md:h-14 max-md:text-base";

export default function GrabDialog({ product, onClose }: ShowcaseProductProps & { onClose: () => void }) {
  const { canvasRef, markRef } = useGrabParty();
  return (
    <DialogFrame label={`Nice grab. You lifted the ${product.name}`} className={dialog.quick} onClose={onClose}>
      <div className="flex flex-col md:min-h-[min(720px,calc(100dvh-24px))] md:flex-row">
        <div className={`${css.stage} md:w-[52%]`}>
          <span className={css.photo}><ProductPhoto product={product} alt="" sizes="(max-width: 767px) 60vw, 480px" eager /></span>
          <span ref={markRef} aria-hidden className="absolute left-1/2 top-1/2" />
          <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
        </div>
        <div className="flex min-w-0 grow flex-col px-13 pb-12 pt-16 max-xl:px-8 max-md:px-5 max-md:pb-5 max-md:pt-5">
          <p className="pr-14 text-lg font-medium leading-tight text-secondary max-md:text-base">Nice grab</p>
          <h2 className="mt-2.5 pr-10 text-[40px] font-semibold leading-[1.1] tracking-tight text-ink max-xl:text-3xl max-md:text-2xl">
            You lifted the <PreFetchLink href={productHref(product)} prefetch={false} onClick={onClose} className="hover:text-secondary">{product.name}</PreFetchLink>
          </h2>
          <div className="mb-8 mt-8 max-md:my-4"><PriceLine product={product} size="text-[48px] max-xl:text-4xl max-md:text-3xl" /></div>
          <QuickViewFacts product={product} />
          <div className="mt-auto space-y-3 pt-8 max-md:pt-6">
            <ProductAction product={product} className={ACTION} />
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={onClose} className={`${BUTTON.outline} h-[58px] text-base max-md:h-12`}>Grab another</button>
              <SaveButton product={product} labelled className="h-[58px] text-base max-md:h-12" />
            </div>
          </div>
        </div>
      </div>
    </DialogFrame>
  );
}
