import CatalogLayout from "@/Components/Catalog/CatalogLayout";
import Image from "next/image";
import { MdVerified } from "react-icons/md";
import { SORT_OPTIONS_WITH_NEWEST, totalOf, pricesOf } from "@/lib/catalogFilters";
import FirstList from "@/Components/UsedDevice/FirstList";
import { requireString, rec, lowerOpt } from "@/lib/json";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import { idKey } from "@/lib/render";
import Pagination from "@/Components/Shop/Pagination";

interface UsedDeviceSectionProps {
  filterData: unknown;
  categories: unknown;
  pagination: unknown;
  products: unknown[];
  firstHalf: unknown[];
  searchTerm: unknown;
  secondHalf: unknown[];
  currentPage: number;
}

export default function UsedDeviceSection({
  filterData,
  categories,
  pagination,
  products,
  firstHalf,
  searchTerm,
  secondHalf,
  currentPage,
}: UsedDeviceSectionProps) {
  return (
    <CatalogLayout
      hero={
    <div className="flex items-center gap-3 lg:gap-4">
      <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm">
        <Image src="/sidebar-icons/used-device.png" alt="Used Device" width={60} height={60} className="object-contain w-full" />
      </div>
      <div className="flex items-center gap-2">
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Used Device</h1>
        <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
      </div>
    </div>
      } brands={filterData} categories={categories} sortOptions={SORT_OPTIONS_WITH_NEWEST} searchPlaceholder="Search used devices…" title="Pre-owned devices" total={totalOf(pagination, products)} prices={pricesOf(products)}>

    {/* First Section: Multiple of 4 cards */}
    {firstHalf.length > 0 ? (
      <FirstList firstHalf={firstHalf} />
    ) : (
      <div className="text-center py-12 mb-8">
        <h3 className="text-lg font-semibold text-gray-900">{requireString(searchTerm).trim() ? `No products found for "${String(searchTerm)}"` : "No products found for this brand"}</h3>
      </div>
    )}
    {/* Mid-Page Banner */}
    <div className="my-mt">
      {/* {currentPage === 1 && seoData?.info_banner && (
        <div className="w-full h-30 lg:h-50 xl:h-60 my-4 lg:my-6 xl:my-8 overflow-hidden">
          <Image
            src={seoData?.info_banner}
            alt={seoData?.title || "Promotion"}
            width={4000}
            height={3000}
            className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
            unoptimized
            priority
            // Add sizes to help Next.js serve smaller versions to mobile
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1600px"
          />
        </div>
      )} */}
    </div>
    {/* Second Section: Remaining cards */}
    {secondHalf.length > 0 && (
      <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap mb-8">
        {secondHalf.map((product) => (
          <CardMain
            key={idKey(product)}
            product={product}
            name={rec(product)?.product_name}
            category={rec(rec(product)?.category)?.name}
            categoryLink={lowerOpt(rec(rec(product)?.category)?.slug)}
            currentPrice={rec(product)?.final_price}
            originalPrice={rec(product)?.regular_price}
            discountPercentage={rec(product)?.discount_label}
            rating={Number(rec(product)?.total_review) > 0 ? rec(product)?.total_review : ""}
            image={rec(product)?.product_image}
            link={rec(product)?.slug}
            isStock={rec(product)?.is_stock}
            from={"preOwned"}
            quantity={rec(product)?.total_pre_owned}
            priceRange={rec(product)?.price_range}
          />
        ))}
      </div>
    )}
    <Pagination shopProducts={{ pagination }} currentPage={currentPage} />
    </CatalogLayout>
  );
}
