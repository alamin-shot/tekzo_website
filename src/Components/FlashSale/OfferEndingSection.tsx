import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Section from "@/Components/ReuseableComponent/Section";
import Filter from "@/Components/Shop/Filter";
import { pricesOf } from "@/helpers/Catalog/catalogFilters";
import PageDescription from "@/Components/Description/PageDescription";
import type { OfferEndingSectionProps } from "@/types/components/FlashSale/OfferEndingSection/offerEndingSection.types";
import HeaderLogoSection from "@/Components/FlashSale/OfferEndingSection/HeaderLogoSection";
import FlashSaleDeals from "@/Components/FlashSale/FlashSaleDeals";
import DealNav from "@/Components/FlashSale/Deals/DealNav";
import { toNavItem } from "@/helpers/FlashSale/deals.helpers";

export default function OfferEndingSection({
  seo,
  currentFilters,
  sections,
  rest,
  visible,
  pageDescription,
}: OfferEndingSectionProps) {
  return (
    <div>
      <Breadcrumbs />

      <Section>
        <HeaderLogoSection seo={seo} />

        <Filter
          currentFilters={currentFilters}
          title="Flash sale deals"
          titleSlot={sections.length > 1 ? <DealNav deals={sections.map(toNavItem)} restCount={rest.length} /> : undefined}
          total={visible.length}
          prices={pricesOf(visible)}
          searchPlaceholder="Search flash sale deals…"
        >
          <FlashSaleDeals sections={sections} rest={rest} />
        </Filter>
      </Section>
      <PageDescription
        title={`Learn More About ${String(seo?.siteName || "TEKZO")} Flash Sale`}
        description={pageDescription}
      />
    </div>
  );
}
