import { StorageCombobox } from "@/Components/PreownedDevice/PreOwnedFilter/StorageCombobox";
import { CustomSelect } from "@/Components/PreownedDevice/PreOwnedFilter/CustomSelect";
import { BATTERY_HEALTH_OPTIONS } from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.data";
import { text } from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.helpers";
import type { usePreOwnedFilter } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilter";

interface StorageBatteryHealthFieldsProps {
  preOwnedFilter: ReturnType<typeof usePreOwnedFilter>;
}

export default function StorageBatteryHealthFields({ preOwnedFilter }: StorageBatteryHealthFieldsProps) {
  const {
    storage, setStorage, batteryHealth, setBatteryHealth, minPrice, setMinPrice, maxPrice,
    setMaxPrice,
  } = preOwnedFilter;

  return (
    <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
          Storage
        </p>
        <StorageCombobox
          value={storage}
          onChange={(val) => setStorage(val)}
        />
      </div>

      <div className="space-y-2">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
          Battery Health
        </p>
        <CustomSelect
          value={batteryHealth}
          options={BATTERY_HEALTH_OPTIONS}
          onChange={(val) => setBatteryHealth(val)}
        />
      </div>

      <div className="space-y-2">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
          Price range
        </p>
        <div className="flex flex-row items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={text(minPrice)}
            onChange={(e) => setMinPrice(e.target.value)}
            className="h-[40px] w-full flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-400 transition-all"
          />
          <span className="text-gray-300 self-center">—</span>
          <input
            type="number"
            placeholder="Max"
            value={text(maxPrice)}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="h-[40px] w-full flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-teal-400 transition-all"
          />
        </div>
      </div>
    </div>
  );
}
