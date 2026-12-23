import { useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, fieldsOf, lengthOpt, mapList, errMessage, filterList } from "@/lib/json";
import type { useSellYourDeviceState } from "@/Components/SellYourDevice/hooks/useSellYourDeviceState";

interface UseSellYourDeviceEffectsParams {
  sellYourDeviceState: ReturnType<typeof useSellYourDeviceState>;
  requestId: unknown;
}

export function useSellYourDeviceEffects({ sellYourDeviceState, requestId }: UseSellYourDeviceEffectsParams) {
  const {
    isEditing, setForm, setExistingImages, setFeatures, setLoadError, setLoadingExisting,
    existingImages, removedImageIds,
  } = sellYourDeviceState;

  useEffect(() => {
    if (!isEditing) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await clientFetchAPI(
          `/customer/sell-device-requests/${String(requestId)}`,
          "GET",
        );
        const data = rec(res)?.data;
        if (!data || cancelled) return;
        const d = fieldsOf(data);

        setForm({
          ad_title: d.ad_title ?? "",
          category_id: rec(d.category)?.id ?? "",
          new_district_id: rec(d.district)?.id ?? "",
          brand_id: rec(d.brand)?.id ?? "",
          model: d.model ?? "",
          condition: d.condition ?? "",
          ram: d.ram ?? "",
          storage: d.storage ?? "",
          color: d.color ?? "",
          is_exchange_possible: Boolean(d.is_exchange_possible),
          description: d.description ?? "",
          phone_number: d.phone_number ?? "",
          video_url: d.video_url ?? "",
          asking_price: d.asking_price != null ? String(d.asking_price) : "",
          is_negotiable: Boolean(d.is_negotiable),
        });
        setExistingImages(d.images ?? []);
        setFeatures(
          lengthOpt(d.features)
            ? mapList(d.features, (f) => ({
                key: fieldsOf(f).feature_name,
                value: fieldsOf(f).feature_value,
              }))
            : [{ key: "", value: "" }],
        );
      } catch (err) {
        if (!cancelled) {
          setLoadError(errMessage(err) || "Failed to load this listing.");
        }
      } finally {
        if (!cancelled) setLoadingExisting(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isEditing, requestId, setExistingImages, setFeatures, setForm, setLoadError, setLoadingExisting]);

  // ─── Feature handlers ─────────────────────────────────────────────────────
  const addFeature = () =>
    setFeatures((prev) => [...prev, { key: "", value: "" }]);

  const removeFeature = (i: number) =>
    setFeatures((prev) => prev.filter((_, idx) => idx !== i));

  const updateFeature = (i: number, field: "key" | "value", val: string) =>
    setFeatures((prev) => {
      const updated = [...prev];
      updated[i] = Object.assign({}, updated[i], { [field]: val });
      return updated;
    });

  const remainingExistingCount = filterList(existingImages,
    (img) => !removedImageIds.includes(fieldsOf(img).id),
  ).length;

  return { remainingExistingCount, updateFeature, removeFeature, addFeature };
}
