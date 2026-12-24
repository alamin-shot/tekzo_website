import type { ThemedDealSection } from "@/types/components/FlashSale/deals.types";
import DealList from "@/Components/FlashSale/Deals/DealList";
import DealProducts from "@/Components/FlashSale/Deals/DealProducts";
import DealSection from "@/Components/FlashSale/Deals/DealSection";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";

type FlashSaleDealsProps = {
  sections: ThemedDealSection[];
  rest: unknown[];
};

/** Every running deal in its own section, then the products of no deal. */
export default function FlashSaleDeals({ sections, rest }: FlashSaleDealsProps) {
  const deals = sections.map((deal) => ({
    slug: deal.slug,
    title: deal.title,
    startAt: deal.startAt,
    endAt: deal.endAt,
    section: <DealSection deal={deal} />,
  }));
  const more = rest.length ? (
    <section aria-label={sections.length ? "More flash sale products" : "Flash sale products"} className="@container flex flex-col gap-3 lg:gap-4">
      {sections.length ? <h2 className="text-lg font-bold text-gray-900 lg:text-xl">More flash sale products</h2> : null}
      <DealProducts products={rest} startOpen={sections.length === 0} />
    </section>
  ) : null;

  return <DealList deals={deals} rest={more} empty={<NoProductFound />} />;
}
