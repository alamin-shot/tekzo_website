"use client";

import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import VariantSelect from "@/Components/ReuseableComponent/VariantSelect";
import BuyButton from "@/Components/Showcase/Actions/BuyButton";
import CompareButton from "@/Components/Showcase/Actions/CompareButton";
import ProductAction from "@/Components/Showcase/Actions/ProductAction";
import SaveButton from "@/Components/Showcase/Actions/SaveButton";
import PriceLine from "@/Components/Showcase/Cards/PriceLine";
import DialogFrame from "@/Components/Showcase/Dialogs/DialogFrame";
import QuickViewFacts from "@/Components/Showcase/Dialogs/QuickViewFacts";
import QuickViewStage from "@/Components/Showcase/Dialogs/QuickViewStage";
import { isInStockVariant } from "@/helpers/ReuseableComponent/CartModal/cartModal.helpers";
import { productHref } from "@/helpers/Showcase/showcaseText.helpers";
import { useQuickViewProduct } from "@/hooks/Showcase/useQuickViewProduct";
import css from "@/app/styles/showcase/dialog.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

export default function QuickView({ product, onClose }: ShowcaseProductProps & { onClose: () => void }) {
  const { shown, variants, variantId, choose, line, canBuy, failed } = useQuickViewProduct(product);
  const isBuyable = product.status === "ready" && (!product.bookable || product.booking > 0);
  const action = "h-[66px] w-full px-6 text-lg max-md:h-14 max-md:text-base";

  return (
    <DialogFrame label={product.name} className={css.quick} onClose={onClose}>
      <div className="flex flex-col md:min-h-[min(800px,calc(100dvh-24px))] md:flex-row">
        <QuickViewStage product={shown} />
        <div className="flex min-w-0 grow flex-col px-13 pb-12 pt-14 max-xl:px-8 max-md:px-5 max-md:pb-5 max-md:pt-5">
          <p className="pr-14 text-lg font-medium leading-tight text-secondary max-md:text-base">{product.category}</p>
          <h2 className="mt-2.5 pr-10 text-[40px] font-semibold leading-[1.1] tracking-tight text-ink max-xl:text-3xl max-md:text-2xl">
            <PreFetchLink href={productHref(product)} prefetch={false} onClick={onClose} className="hover:text-secondary">{product.name}</PreFetchLink>
          </h2>
          <div className="mb-8 mt-8 max-md:my-4"><PriceLine product={shown} size="text-[54px] max-xl:text-4xl max-md:text-3xl" /></div>
          <QuickViewFacts product={shown} />
          {variants.length > 1 ? (
            <div className="mt-6"><VariantSelect label="Choose a version" variants={variants} selectedId={variantId} isInStock={isInStockVariant} onSelect={choose} /></div>
          ) : null}
          {failed && isBuyable ? <p className="mt-4 text-sm text-ink-soft">We couldn&apos;t load the versions of this product. You can still try to buy it.</p> : null}
          <div className="mt-auto space-y-3 pt-8 max-md:pt-6">
            {isBuyable
              ? <BuyButton key={variantId} product={product} line={line} disabled={!canBuy} className={action} />
              : <ProductAction product={product} className={action} />}
            {product.booking ? <ProductAction product={product} single className={action} /> : null}
            <div className="grid grid-cols-2 gap-2">
              <CompareButton product={product} labelled className="h-[58px] text-base max-md:h-12" />
              <SaveButton product={product} labelled className="h-[58px] text-base max-md:h-12" />
            </div>
          </div>
        </div>
      </div>
    </DialogFrame>
  );
}
