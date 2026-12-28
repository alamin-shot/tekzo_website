import CompareButton from "@/Components/Showcase/Actions/CompareButton";
import ProductAction from "@/Components/Showcase/Actions/ProductAction";
import PriceLine from "@/Components/Showcase/Cards/PriceLine";
import FindThumb from "@/Components/Showcase/FindThumb";
import { FINDS_LOOK } from "@/data/Showcase/showcase.data";
import type { FindsBarProps } from "@/types/components/Showcase/findsBar.types";

/** Under a scene: what has been found, and the price and buttons of the chosen find. */
export default function FindsBar({ products, isFound, chosen, choose, count, note, hint, hiddenLabel, hidden, more }: FindsBarProps) {
  const find = isFound(chosen) ? products[chosen] : null;
  const look = products.length > 4 ? FINDS_LOOK.many : FINDS_LOOK.few;
  return (
    <div className={look.bar}>
      <p className="text-base text-ink-soft max-sm:text-sm"><strong className="block text-[22px] font-semibold leading-tight text-ink max-sm:text-lg">{count}</strong>{note}</p>
      <ul className={look.list}>
        {products.map((product, index) => (
          <li key={product.slug}>
            <FindThumb product={product} isFound={isFound(index)} isChosen={index === chosen} choose={() => choose(index)} hidden={hidden} label={isFound(index) ? `Show ${product.name}` : hiddenLabel(index)} className={look.thumb} />
          </li>
        ))}
      </ul>
      <div className={look.find} aria-live="polite">
        {find ? (
          <>
            <div className={look.price}>
              <p className="mb-2.5 truncate text-xl font-medium leading-tight text-ink max-sm:text-base">{find.name}</p>
              <PriceLine product={find} size="text-[27px] max-sm:text-xl" />
            </div>
            <div className={`flex shrink-0 gap-2.5 ${more ? "max-lg:grid max-sm:*:text-sm min-[360px]:max-lg:grid-cols-[auto_1fr]" : ""}`}>
              {more}
              <CompareButton product={find} labelled className="h-[54px] px-7 text-base max-sm:h-12 max-sm:grow max-sm:px-3" />
              <ProductAction key={find.slug} product={find} single className="h-[54px] min-w-[179px] px-6 text-base max-sm:h-12 max-sm:min-w-0 max-sm:grow max-sm:px-3" />
            </div>
          </>
        ) : <p className="text-base text-ink-soft max-sm:text-sm">{hint}</p>}
      </div>
    </div>
  );
}
