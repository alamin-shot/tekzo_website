import { getPreOwnedProducts, getConditions, getGroupedPreOwnedProducts, getSettings, getStorages } from "@/services/api";
import PreOwnedDeviceClient from "@/Components/PreownedDevice/PreOwnedDeviceClient";
import RecentlySold from "@/Components/PreownedDevice/RecentlySold";
import SimilarModels from "@/Components/PreownedDevice/SimilarModels";
import NotifyOnWhatsApp from "@/Components/ReuseableComponent/NotifyOnWhatsApp";
import UsedPhoneFaq from "@/Components/PreownedDevice/UsedPhoneFaq";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import type { SlugPageProps } from "@/types/route";
import { fieldsOf, rec } from "@/lib/json";
import BreadcrumbJsonLd from "@/Components/SEO/BreadcrumbJsonLd";
import UsedModelJsonLd from "@/Components/SEO/UsedModelJsonLd";
import { modelStock, similarModels } from "@/helpers/PreownedDevice/usedModel.helpers";
export { generateMetadata } from "@/services/metadata/usedDeviceModel.metadata";

export default async function PreOwnedDevicePage({ params, searchParams }: SlugPageProps) {
  const { slug } = await params;
  const { page } = fieldsOf(await searchParams);
  const currentPage = Number(page) || 1;

  const [productsRes, conditions, storages] = await Promise.all([
    getPreOwnedProducts(slug, currentPage),
    getConditions(),
    getStorages(),
  ]);

  if (!productsRes) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center text-3xl mb-4 mx-auto">
            ⚠️
          </div>
          <p className="text-base font-semibold text-gray-700 mb-1">
            Error loading products
          </p>
          <p className="text-sm text-gray-400">Failed to load products</p>
        </div>
      </div>
    );
  }

  const resData = rec(rec(productsRes)?.data);
  const listings = resData?.preOwneds ?? [];
  const brandRaw = resData?.brand ?? null;
  const brand = rec(brandRaw);
  const seo = rec(resData?.seoData ?? null);
  const pagination = resData?.pagination ?? null;
  const firstUnit = rec(listings)?.[0];
  const stock = modelStock(resData);
  // 48 is the API's largest page: every model in stock, to pick the closest from
  const similar = stock.isSoldOut ? similarModels(rec(await getGroupedPreOwnedProducts(1, 48))?.groups, slug) : [];

  const soldOutLinks = stock.isSoldOut ? (
    <>
      <div className="mb-6"><NotifyOnWhatsApp companySetting={await getSettings()} productName={`used ${String(rec(firstUnit)?.product_name || slug.replace(/-/g, " "))}`} /></div>
      <SimilarModels models={similar} />
    </>
  ) : null;

  return (
    <div>
      <BreadcrumbJsonLd items={[{ name: "Used Devices", path: "/used-device" }, { name: rec(firstUnit)?.product_name, path: `/used-device/${slug}` }]} />
      <UsedModelJsonLd unit={firstUnit} brand={brand} stock={stock} />
      <PreOwnedDeviceClient
        listings={listings}
        conditions={conditions}
        storages={storages}
        brand={brandRaw}
        pagination={pagination}
        currentPage={currentPage}
        stock={stock}
        similarModels={soldOutLinks}
      />
      <RecentlySold units={stock.recentlySold} />
      <UsedPhoneFaq />
      <PageDescription
        title={
          brand?.name
            ? `Learn More About Used ${String(brand.name)}`
            : "Learn More About Pre-Owned Devices"
        }
        description={seo?.long_description}
      />
    </div>
  );
}
