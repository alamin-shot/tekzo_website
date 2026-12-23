import { useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, lengthStrict } from "@/lib/json";
import type { useAddressFormState } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressFormState";

interface UseAddAddressPopupEffectsParams {
  addressFormState: ReturnType<typeof useAddressFormState>;
  initialData: unknown;
}

export function useAddAddressPopupEffects({ addressFormState, initialData }: UseAddAddressPopupEffectsParams) {
  const {
    setDistrictsLoading, setDistricts, form, setAreas, setAreasLoading, isEditMode, areas,
    setForm, setVisible,
  } = addressFormState;

  // ✅ Districts fetch
  useEffect(() => {
    const fetchDistricts = async () => {
      setDistrictsLoading(true);
      try {
        const data = await clientFetchAPI("/districts", "GET");
        setDistricts(rec(data)?.data || []);
      } catch (err) {
        console.error("Districts fetch failed:", err);
      } finally {
        setDistrictsLoading(false);
      }
    };
    fetchDistricts();
  }, [setDistricts, setDistrictsLoading]);

  // ✅ Areas fetch — district_id change হলে
  useEffect(() => {
    if (!form.district_id) {
      setAreas([]);
      return;
    }
    const fetchAreas = async () => {
      setAreasLoading(true);
      try {
        const data = await clientFetchAPI(`/areas/${String(form.district_id)}`, "GET");
        setAreas(rec(data)?.data || []);
      } catch (err) {
        console.error("Areas fetch failed:", err);
      } finally {
        setAreasLoading(false);
      }
    };
    fetchAreas();
  }, [form.district_id, setAreas, setAreasLoading]);

  // ✅ areas load edit mode এ area_id + thana + postcode confirm
  useEffect(() => {
    const ini = rec(initialData);
    if (!isEditMode || lengthStrict(areas) === 0 || !ini?.area_id) return;
    setForm((p) => ({
      ...p,
      area_id: ini.area_id || "",
      thana: rec(ini.area)?.thana || "",
      postcode: rec(ini.area)?.postcode || "",
    }));
  }, [areas, isEditMode, initialData, setForm]);

  // ✅ Animation
  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, [setVisible]);
}
