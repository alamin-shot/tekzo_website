import type { Metadata } from "next";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PageDescription from "@/Components/Description/PageDescription";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import ShowcaseLayer from "@/Components/Showcase/ShowcaseLayer";
import TekzoNewArrivalSection from "@/Components/NewArrival/TekzoNewArrivalSection";
import { ARRIVALS_PATH } from "@/data/NewArrival/arrivalPage.data";
import { arrivalMetadata } from "@/helpers/NewArrival/arrivalMetadata.helpers";
import { arrivalHref } from "@/helpers/NewArrival/arrivalPage.helpers";
import { rec } from "@/lib/json";
import { getSliders } from "@/services/api";
import { getPageBanner } from "@/services/media/pageBanner.service";
import { getArrivalList, getArrivalPage } from "@/services/api/product/arrivalPage";
import type { SearchPageProps } from "@/types/route";

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const params = await searchParams;
  const { pagination, failed = false } = await getArrivalList(params);
  return arrivalMetadata(params, rec(pagination)?.last_page, failed);
}

export default async function NewArrivalProductsPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const [arrivals, sliders] = await Promise.all([getArrivalPage(params), getSliders()]);
  // POS "Sliders", type "New Feature"; null when staff switch it off
  const banner = await getPageBanner(rec(rec(sliders)?.newFeatureBanner)?.image);

  return (
    <div className="min-h-screen">
      <ProductListJsonLd products={arrivals.raw} path={ARRIVALS_PATH} name="New Arrival" />
      <Banner image={banner} title="New Arrival" h1={undefined} hideImageOnMobile={undefined} />

      <div>
        <Breadcrumbs />
        <TekzoNewArrivalSection arrivals={arrivals} hrefOf={(page) => arrivalHref(params, page)} />
        <PageDescription title="Learn More About TEKZO New Arrivals" description={arrivals.description} />
      </div>
      <ShowcaseLayer />
    </div>
  );
}
