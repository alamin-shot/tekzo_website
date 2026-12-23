import { useRef, useState } from "react";
import { flattenCategories } from "@/Components/SellYourDevice/sellYourDevice.helpers";
import type {
  SellDeviceForm,
  SellDeviceFeature,
  SellDeviceImage,
} from "@/types/props/product";
import { emptyForm } from "@/Components/SellYourDevice/sellYourDevice.data";

interface UseSellYourDeviceStateParams {
  requestId: unknown;
  categories: unknown;
}

export function useSellYourDeviceState({ requestId, categories }: UseSellYourDeviceStateParams) {
  const isEditing = Boolean(requestId);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const flatCategories = flattenCategories(categories);

  const [form, setForm] = useState<SellDeviceForm>(emptyForm);
  const [features, setFeatures] = useState<SellDeviceFeature[]>([{ key: "", value: "" }]);
  const [images, setImages] = useState<SellDeviceImage[]>([]);
  // Existing images already on the server (edit mode only) — removal is
  // tracked separately since they're deleted via remove_image_ids, not by
  // just dropping them from local state.
  const [existingImages, setExistingImages] = useState<unknown>([]);
  const [removedImageIds, setRemovedImageIds] = useState<unknown[]>([]);
  const [imageError, setImageError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<unknown>("");
  const [errors, setErrors] = useState<Record<string, unknown>>({});
  const [loadingExisting, setLoadingExisting] = useState(isEditing);
  const [loadError, setLoadError] = useState<unknown>("");

  return {
    isEditing, setForm, setExistingImages, setFeatures, setLoadError, setLoadingExisting,
    existingImages, removedImageIds, images, setImageError, setImages, setRemovedImageIds,
    setErrors, form, setSubmitError, features, setSubmitting, setSubmitted, submitted,
    loadingExisting, loadError, errors, flatCategories, imageInputRef, imageError,
    submitError, submitting,
  };
}
