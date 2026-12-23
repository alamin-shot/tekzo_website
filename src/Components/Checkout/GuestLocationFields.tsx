import { labelClass, inputClass } from "@/Components/Checkout/checkoutStyles";
import { inputValue, idKey, nodeOf } from "@/lib/render";
import { filterList, requireString, fieldsOf } from "@/lib/json";
import { Loader2 } from "lucide-react";
import type { useCheckout } from "@/Components/Checkout/hooks/useCheckout";

interface GuestLocationFieldsProps {
  checkout: ReturnType<typeof useCheckout>;
}

export default function GuestLocationFields({ checkout }: GuestLocationFieldsProps) {
  const {
    distRef, districtSearch, setShowDistList, setDistrictSearch, showDistList,
    districtsList, handleDistrictSelect, areaRef, district, areaSearch, isAreasLoading,
    setShowAreaList, setAreaSearch, showAreaList, areasList, handleAreaSelect,
  } = checkout;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
      <div className="relative" ref={distRef}>
        <label className={labelClass}>District *</label>
        <input
          type="text"
          placeholder="Search District..."
          value={inputValue(districtSearch)}
          onFocus={() => setShowDistList(true)}
          onChange={(e) => {
            setDistrictSearch(e.target.value);
            setShowDistList(true);
          }}
          className={inputClass}
        />
        {showDistList && (
          <div className="absolute z-50 w-full mt-1 bg-dark border border-gray-100 rounded-xl shadow-xl max-h-60 overflow-y-auto">
            {filterList(districtsList, (d) => requireString(fieldsOf(d).name).toLowerCase().includes(requireString(districtSearch).toLowerCase()))
              .map((d) => (
                <div key={idKey(d)} onClick={() => handleDistrictSelect(d)} className="px-4 py-3 hover:bg-secondary/10 cursor-pointer text-sm">
                  {nodeOf(fieldsOf(d).name)}
                </div>
              ))}
          </div>
        )}
      </div>

      <div className="relative" ref={areaRef}>
        <label className={labelClass}>Upazila / Area *</label>
        <input
          type="text"
          placeholder={district ? "Search Area..." : "Select district first"}
          value={inputValue(areaSearch)}
          disabled={!district || isAreasLoading}
          onFocus={() => setShowAreaList(true)}
          onChange={(e) => {
            setAreaSearch(e.target.value);
            setShowAreaList(true);
          }}
          className={inputClass + " disabled:opacity-50"}
        />
        {isAreasLoading && <Loader2 size={14} className="absolute right-4 top-10 animate-spin text-secondary" />}
        {showAreaList && (
          <div className="absolute z-50 w-full mt-1 bg-dark border border-gray-100 rounded-xl shadow-xl max-h-60 overflow-y-auto">
            {filterList(areasList, (a) => requireString(fieldsOf(a).name).toLowerCase().includes(requireString(areaSearch).toLowerCase()))
              .map((a) => (
                <div key={idKey(a)} onClick={() => handleAreaSelect(a)} className="px-4 py-3 hover:bg-secondary/10 cursor-pointer text-sm">
                  {nodeOf(fieldsOf(a).name)}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
