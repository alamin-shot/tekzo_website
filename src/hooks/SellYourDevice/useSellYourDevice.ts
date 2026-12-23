import { useSellYourDeviceState } from "@/hooks/SellYourDevice/useSellYourDeviceState";
import { useSellYourDeviceEffects } from "@/hooks/SellYourDevice/useSellYourDeviceEffects";
import { useSellYourDeviceImages } from "@/hooks/SellYourDevice/useSellYourDeviceImages";
import { useSellYourDeviceValidate } from "@/hooks/SellYourDevice/useSellYourDeviceValidate";
import { useSellYourDeviceSubmit } from "@/hooks/SellYourDevice/useSellYourDeviceSubmit";

interface UseSellYourDeviceParams {
  requestId: unknown;
  categories: unknown;
}

export function useSellYourDevice({ requestId, categories }: UseSellYourDeviceParams) {
  const sellYourDeviceState = useSellYourDeviceState({ requestId, categories });
  const {
    isEditing, setForm, setFeatures, existingImages, removedImageIds, images, setImages,
    form, features, setSubmitted, submitted, loadingExisting, loadError, errors,
    flatCategories, imageInputRef, imageError, submitError, submitting,
  } = sellYourDeviceState;

  const { remainingExistingCount, updateFeature, removeFeature, addFeature } = useSellYourDeviceEffects({ sellYourDeviceState, requestId });

  const { handleChange, handleImages, removeExistingImage, removeImage } = useSellYourDeviceImages({ sellYourDeviceState, remainingExistingCount });

  const { validate } = useSellYourDeviceValidate({ form, remainingExistingCount, images });

  const { handleSubmit } = useSellYourDeviceSubmit({ sellYourDeviceState, validate, requestId });

  return {
    submitted, isEditing, form, setSubmitted, setForm, setImages, setFeatures,
    loadingExisting, loadError, handleSubmit, errors, handleChange, flatCategories,
    features, updateFeature, removeFeature, addFeature, existingImages, removedImageIds,
    images, imageInputRef, handleImages, imageError, removeExistingImage, removeImage,
    submitError, submitting,
  };
}
