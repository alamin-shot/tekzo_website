import { requireString } from "@/lib/json";
import type { useSellYourDeviceState } from "@/Components/SellYourDevice/hooks/useSellYourDeviceState";
import type { useSellYourDeviceEffects } from "@/Components/SellYourDevice/hooks/useSellYourDeviceEffects";

type UseSellYourDeviceValidateParams = Pick<
  ReturnType<typeof useSellYourDeviceState>,
  | "form" | "images"
> & Pick<ReturnType<typeof useSellYourDeviceEffects>, "remainingExistingCount">;

export function useSellYourDeviceValidate({ form, remainingExistingCount, images }: UseSellYourDeviceValidateParams) {
  // ─── Validation ───────────────────────────────────────────────────────────
  const validate = () => {
    const e: Record<string, string> = {};
    if (!requireString(form.ad_title).trim()) e.ad_title = "Ad title is required.";
    if (!form.category_id) e.category_id = "Select a category.";
    if (!requireString(form.model).trim()) e.model = "Model is required.";
    if (!form.condition) e.condition = "Select a condition.";
    if (!requireString(form.phone_number).trim())
      e.phone_number = "Phone number is required.";
    else if (!/^[0-9+\-\s]{7,15}$/.test(requireString(form.phone_number).trim()))
      e.phone_number = "Enter a valid phone number.";
    if (!requireString(form.asking_price).trim()) e.asking_price = "Price is required.";
    else if (isNaN(Number(form.asking_price)) || Number(form.asking_price) < 0)
      e.asking_price = "Enter a valid price.";
    const uploadedCount =
      remainingExistingCount + images.filter((img) => img.path).length;
    if (uploadedCount < 3) e.images = "Upload at least 3 images.";
    if (!requireString(form.description).trim()) e.description = "Description is required.";
    return e;
  };

  return { validate };
}
