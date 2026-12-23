import { nodeOf, idKey } from "@/lib/render";
import { lengthStrict } from "@/lib/json";
import ConditionChipsList from "@/Components/PreownedDevice/PreOwnedDeviceClient/ConditionChipsList";
import PreOwnedFilter from "@/Components/PreownedDevice/PreOwnedFilter";
import DeviceCard from "@/Components/PreownedDevice/DeviceCard";
import Pagination from "@/Components/Shop/Pagination";
import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

interface MainContentProps {
  preOwnedDevice: ReturnType<typeof usePreOwnedDevice>;
  listings: unknown;
  pagination: unknown;
  currentPage: number;
}

export default function MainContent({ preOwnedDevice, listings, pagination, currentPage }: MainContentProps) {
  const {
    filteredListings, hasAnyFilter, availableConditions, handleConditionFilter,
    selectedCondition, minPrice, maxPrice, sortBy, batteryHealth, selectedStorage,
  } = preOwnedDevice;

  return (
    <main className="py-6 lg:py-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
          Available Units
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {filteredListings.length} of {nodeOf(lengthStrict(listings))} listings{" "}
          {hasAnyFilter && "(filtered)"}
        </p>
      </div>

      {/* Condition Chips */}
      {availableConditions && availableConditions.length > 0 && (
        <ConditionChipsList
          handleConditionFilter={handleConditionFilter}
          selectedCondition={selectedCondition}
          availableConditions={availableConditions}
        />
      )}

      <PreOwnedFilter
        currentFilters={{
          min_price: minPrice || "",
          max_price: maxPrice || "",
          sort_by: sortBy || "",
          battery_health: batteryHealth || "",
          storage: selectedStorage || "",
        }}
      />

      {/* Products Grid */}
      {filteredListings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-2xl border border-gray-200">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-4xl mb-4 shadow-inner">
            📦
          </div>
          <p className="text-lg font-bold text-gray-700 mb-1">
            No units available
          </p>
          <p className="text-sm text-gray-500">
            Try adjusting your filters
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5 gap-3 2xl:gap-4"
          style={{ animation: "fadeUp 0.3s ease" }}
        >
          {filteredListings.map((listing) => (
            <DeviceCard key={idKey(listing)} listing={listing} />
          ))}
        </div>
      )}

      {/* Pagination reflects the server-side page of `listings` — hide
          it once client-side filters narrow that down, same as the
          main used-device listing page. */}
      {!hasAnyFilter && (
        <Pagination
          shopProducts={{ pagination }}
          currentPage={currentPage}
        />
      )}
    </main>
  );
}
