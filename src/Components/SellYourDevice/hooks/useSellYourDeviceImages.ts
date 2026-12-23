import type { ChangeEvent } from "react";
import type { SellDeviceImage, SellDeviceField } from "@/types/props/product";
import { uploadImageInChunks } from "@/Components/SellYourDevice/sellYourDevice.helpers";
import { errMessage } from "@/lib/json";
import type { useSellYourDeviceEffects } from "@/Components/SellYourDevice/hooks/useSellYourDeviceEffects";
import type { useSellYourDeviceState } from "@/Components/SellYourDevice/hooks/useSellYourDeviceState";

type UseSellYourDeviceImagesParams = Pick<ReturnType<typeof useSellYourDeviceEffects>, "remainingExistingCount"> & {
  sellYourDeviceState: ReturnType<typeof useSellYourDeviceState>;
};

export function useSellYourDeviceImages({ sellYourDeviceState, remainingExistingCount }: UseSellYourDeviceImagesParams) {
  const { images, setImageError, setImages, setRemovedImageIds, setForm, setErrors } = sellYourDeviceState;

  // ─── Image handlers ───────────────────────────────────────────────────────
  const handleImages = (e: ChangeEvent<HTMLInputElement>) => {
    // `Array.from(e.target.files)` threw for a null FileList
    const fileList = e.target.files;
    if (fileList === null) throw new TypeError("object null is not iterable (cannot read property Symbol(Symbol.iterator))");
    const files = Array.from(fileList);
    e.target.value = ""; // allow re-selecting the same file later
    const total = remainingExistingCount + images.length + files.length;
    if (total > 8) {
      setImageError("You can upload a maximum of 8 images.");
      return;
    }
    setImageError("");

    const newImages = files.map((f): SellDeviceImage => ({
      localId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      file: f,
      url: URL.createObjectURL(f),
      path: null,
      progress: 0,
      uploading: true,
      error: null,
    }));
    setImages((prev) => [...prev, ...newImages]);

    newImages.forEach((img) => {
      uploadImageInChunks(img.file, (progress: unknown) => {
        setImages((prev) =>
          prev.map((p) =>
            p.localId === img.localId ? { ...p, progress } : p,
          ),
        );
      })
        .then((path: unknown) => {
          if (typeof path !== "string" || !path) {
            throw new Error("Upload failed. Please try again.");
          }
          setImages((prev) =>
            prev.map((p) =>
              p.localId === img.localId
                ? { ...p, path, uploading: false, progress: 100 }
                : p,
            ),
          );
        })
        .catch((err: unknown) => {
          setImages((prev) =>
            prev.map((p) =>
              p.localId === img.localId
                ? {
                    ...p,
                    uploading: false,
                    error: errMessage(err) || "Upload failed",
                  }
                : p,
            ),
          );
        });
    });
  };

  const removeImage = (localId: string) =>
    setImages((prev) => prev.filter((img) => img.localId !== localId));

  const removeExistingImage = (id: unknown) =>
    setRemovedImageIds((prev) => [...prev, id]);

  // ─── Form change ──────────────────────────────────────────────────────────
  const handleChange = (field: SellDeviceField, val: unknown) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return { handleChange, handleImages, removeExistingImage, removeImage };
}
