import { useEffect,useState } from "react";
import { fieldsOf } from "@/lib/json";
import type { useCheckoutState } from "@/hooks/Checkout/useCheckoutState";
import { fetchAreasResponse, fetchDistrictsResponse } from "@/services/storefront/public.service";

interface UseCheckoutLocationsParams {
  checkoutState: ReturnType<typeof useCheckoutState>;
  district: unknown;
}

export function useCheckoutLocations({ checkoutState, district }: UseCheckoutLocationsParams) {
  const {
    distRef, setShowDistList, areaRef, setShowAreaList, setDistrictsList,
    setIsAreasLoading, setAreasList, setDistrict, setDistrictSearch, setArea,
    setAreaSearch, setForm,
  } = checkoutState;

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Mouse targets are DOM nodes; `contains(null)` is false.
      const target = e.target instanceof Node ? e.target : null;
      if (distRef.current && !distRef.current.contains(target)) setShowDistList(false);
      if (areaRef.current && !areaRef.current.contains(target)) setShowAreaList(false);
    };
    window.addEventListener("mousedown", handleClick);
    return () => window.removeEventListener("mousedown", handleClick);
  }, [areaRef, distRef, setShowAreaList, setShowDistList]);

  // 1. Fetch Districts
  useEffect(() => {
    fetchDistrictsResponse()
      .then((res) => res.json())
      .then((result: unknown) => setDistrictsList(fieldsOf(result).data || []))
      .catch((err) => console.error(err));
  }, [setDistrictsList]);

  // 2. Fetch Areas when district ID changes. The list is cleared and the
  // loader shown during render; the effect only fetches.
  const [areasDistrict, setAreasDistrict] = useState<unknown>(district);
  if (district !== areasDistrict) {
    setAreasDistrict(district);
    if (district) {
      setIsAreasLoading(true);
    } else {
      setAreasList([]);
    }
  }

  useEffect(() => {
    if (!district) {
      return;
    }
    const fetchAreas = async () => {
      try {
        const res = await fetchAreasResponse(String(district));
        const result: unknown = await res.json();
        setAreasList(fieldsOf(result).data || []);
      } finally {
        setIsAreasLoading(false);
      }
    };
    fetchAreas();
  }, [district, setAreasList, setIsAreasLoading]);

  const handleDistrictSelect = (d: unknown) => {
    setDistrict(fieldsOf(d).id);
    setDistrictSearch(fieldsOf(d).name);
    setShowDistList(false);
    // Reset area
    setArea("");
    setAreaSearch("");
    setForm((prev) => ({ ...prev, thana: "", postcode: "" }));
  };

  const handleAreaSelect = (a: unknown) => {
    setArea(fieldsOf(a).id);
    setAreaSearch(fieldsOf(a).name);
    setShowAreaList(false);
    // Auto-fill according to your API image
    setForm((prev) => ({
      ...prev,
      thana: fieldsOf(a).thana || "",
      postcode: fieldsOf(a).postcode || "",
    }));
  };

  return { handleDistrictSelect, handleAreaSelect };
}
