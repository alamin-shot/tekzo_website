import Section from "@/Components/ReuseableComponent/Section";
import Image from "next/image";
import { MdVerified } from "react-icons/md";
import { nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import type { TekzoNewArrivalSectionProps } from "@/app/(main)/new-arrival-products/_components/TekzoNewArrivalSection/tekzoNewArrivalSection.types";
import FilterList from "@/app/(main)/new-arrival-products/_components/TekzoNewArrivalSection/FilterList";

export default function TekzoNewArrivalSection({
  displayProducts,
  pagination,
  products,
  currentFilters,
  currentPage,
}: TekzoNewArrivalSectionProps) {
  return (
    <Section>
      <div>
        {/* Header with Logo, Title & Verification Tick Mark (Countdown avoided as requested) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          {/* Left: Logo + Title */}
          <div className="flex items-center gap-3 lg:gap-4 min-w-0">
            {/* Logo Icon */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 shadow-sm">
              <Image
                src="/sidebar-icons/offers.png"
                alt="New Arrival"
                width={60}
                height={60}
                className="object-contain w-full"
              />
            </div>

            {/* Title & Verification Tick Mark */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                  TEKZO New Arrival
                </h1>
                <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
              </div>
              <p className="text-xs lg:text-sm text-gray-500">
                Explore our latest arrivals &mdash; authentic tech products just arrived!
              </p>
            </div>
          </div>

          {/* Right: Item Count */}
          <div className="text-xs lg:text-sm text-gray-500 shrink-0 font-medium">
            Showing <span className="font-bold text-gray-900">{displayProducts.length}</span> of <span className="font-bold text-gray-900">{nodeOf(rec(pagination)?.total || products.length)}</span> items
          </div>
        </div>

        {/* Filter Section */}
        <FilterList
          currentFilters={currentFilters}
          pagination={pagination}
          products={products}
          displayProducts={displayProducts}
          currentPage={currentPage}
        />
      </div>
    </Section>
  );
}
