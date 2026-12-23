import type { SyntheticEvent } from "react";
import { requireString, errMessage } from "@/lib/json";
import type { SellDevicePayload } from "@/types/props/product";
import clientFetchAPI from "@/utils/clientFetchAPI";
import type { useSellYourDeviceState } from "@/Components/SellYourDevice/hooks/useSellYourDeviceState";
import type { useSellYourDeviceValidate } from "@/Components/SellYourDevice/hooks/useSellYourDeviceValidate";

type UseSellYourDeviceSubmitParams = Pick<ReturnType<typeof useSellYourDeviceValidate>, "validate"> & {
  sellYourDeviceState: ReturnType<typeof useSellYourDeviceState>;
  requestId: unknown;
};

export function useSellYourDeviceSubmit({ sellYourDeviceState, validate, requestId }: UseSellYourDeviceSubmitParams) {
  const {
    setSubmitError, setErrors, images, features, setSubmitting, form, isEditing,
    removedImageIds, setSubmitted,
  } = sellYourDeviceState;

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setSubmitError("");

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstErrKey = Object.keys(errs)[0];
      setTimeout(() => {
        document
          .getElementById(`field-${firstErrKey}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
      return;
    }

    if (images.some((img) => img.uploading)) {
      setSubmitError("Please wait for all photos to finish uploading.");
      return;
    }

    const uploadedImages = images.filter((img) => img.path);
    const validFeatures = features.filter(
      (f) => requireString(f.key).trim() && requireString(f.value).trim(),
    );

    setSubmitting(true);
    try {
      const payload: SellDevicePayload = {
        ad_title: requireString(form.ad_title).trim(),
        category_id: Number(form.category_id),
        brand_id: form.brand_id ? Number(form.brand_id) : null,
        new_district_id: form.new_district_id
          ? Number(form.new_district_id)
          : null,
        model: requireString(form.model).trim(),
        condition: form.condition,
        ram: form.ram || null,
        storage: form.storage || null,
        color: form.color || null,
        is_exchange_possible: form.is_exchange_possible,
        asking_price: Number(form.asking_price),
        is_negotiable: form.is_negotiable,
        description: requireString(form.description).trim(),
        phone_number: requireString(form.phone_number).trim(),
        video_url: requireString(form.video_url).trim() || null,
        images: uploadedImages.map((img, i) => ({
          path: img.path,
          is_primary: i === 0,
        })),
        features: validFeatures.map((f) => ({
          feature_name: requireString(f.key).trim(),
          feature_value: requireString(f.value).trim(),
        })),
      };

      if (isEditing) {
        payload.remove_image_ids = removedImageIds;
        await clientFetchAPI(
          `/customer/sell-device-requests/${String(requestId)}`,
          "PATCH",
          payload,
        );
      } else {
        await clientFetchAPI(
          "/customer/sell-device-requests",
          "POST",
          payload,
        );
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        errMessage(err) || "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return { handleSubmit };
}
