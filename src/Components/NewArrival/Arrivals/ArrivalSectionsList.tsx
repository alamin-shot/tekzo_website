import Picks from "@/Components/NewArrival/Picks/Picks";
import ProductGrid from "@/Components/NewArrival/Arrivals/ProductGrid";
import Torch from "@/Components/NewArrival/Torch/Torch";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import WideCard from "@/Components/Showcase/Cards/WideCard";
import ShowcaseHeading from "@/Components/Showcase/ShowcaseHeading";
import { WIDE_CARDS } from "@/data/NewArrival/arrivalPage.data";
import type { ArrivalSections } from "@/types/components/NewArrival/arrivalPage.types";

/** Page 1: what can be bought, what is coming, and the rest. A section without products isn't drawn. */
export default function ArrivalSectionsList({ ready, soon, out, picks }: ArrivalSections) {
  const [wide, small] = [ready.slice(0, WIDE_CARDS), ready.slice(WIDE_CARDS)];
  return (
    <div className="space-y-14 pt-3 max-sm:space-y-9">
      {ready.length ? (
        <SplitStart>
          <div className="space-y-7 max-sm:space-y-2.5">
            <ul className="grid grid-cols-2 gap-6 max-lg:gap-4 max-md:grid-cols-1 max-sm:gap-2.5">{wide.map((product) => <li key={product.slug}><WideCard product={product} /></li>)}</ul>
            {small.length ? <ProductGrid products={small} /> : null}
          </div>
        </SplitStart>
      ) : null}
      {soon.length ? (
        <SplitStart>
          <section className="space-y-6 max-sm:space-y-4">
            <ShowcaseHeading title="Coming soon" note="Find them in the dark, or see them all below" />
            <Torch products={soon} />
            <ProductGrid products={soon} />
          </section>
        </SplitStart>
      ) : null}
      {out.length || picks.length ? (
        <SplitStart>
          <section className="space-y-6 max-sm:space-y-4">
            <ShowcaseHeading title="More new arrivals" note={!picks.length ? "Out of stock for now" : out.length ? "Out of stock for now, plus a quick way to choose" : "A quick way to choose"} />
            <ProductGrid products={out} lead={picks.length ? <Picks products={picks} /> : null} />
          </section>
        </SplitStart>
      ) : null}
    </div>
  );
}
