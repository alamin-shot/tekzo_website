import type { ThemedDealSection } from "@/types/components/FlashSale/deals.types";
import DealProducts from "@/Components/FlashSale/Deals/DealProducts";
import DealTicket from "@/Components/FlashSale/Deals/DealTicket";
import { dealAnchor } from "@/data/FlashSale/dealAnchors.data";
import { dealStyle } from "@/helpers/FlashSale/dealStyle.helpers";

/** One deal: its ticket and its products, on the colour of its banner. */
export default function DealSection({ deal }: { deal: ThemedDealSection }) {
  return (
    <section
      id={dealAnchor(deal.slug)}
      aria-label={deal.title}
      style={dealStyle(deal.theme)}
      className="scroll-mt-24 rounded-3xl bg-[var(--deal-tint)] p-2.5 lg:rounded-[36px] lg:p-5"
    >
      <div className="@container flex flex-col gap-2.5 lg:gap-5">
        <DealTicket deal={deal} />
        <DealProducts products={deal.products} />
      </div>
    </section>
  );
}
