import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import { filterList, fieldsOf } from "@/lib/json";
import TapAddPhotosItem from "@/Components/SellYourDevice/TapAddPhotosItem";
import { PRIMARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import { nodeOf } from "@/lib/render";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

interface ImagesSectionProps {
  sellYourDevice: ReturnType<typeof useSellYourDevice>;
}

export default function ImagesSection({ sellYourDevice }: ImagesSectionProps) {
  const { existingImages, removedImageIds, images, errors } = sellYourDevice;

  return (
    <SectionCard title="Photos" icon="📷">
      <p className="text-xs text-gray-400 mb-4">
        Upload 3–8 clear photos of your device. First photo will be the
        cover.
      </p>
      <div id="field-images">
        {(() => {
          const visibleExisting = filterList(existingImages,
            (img) => !removedImageIds.includes(fieldsOf(img).id),
          );
          const totalCount = visibleExisting.length + images.length;
          return (
            <TapAddPhotosItem
              sellYourDevice={sellYourDevice}
              totalCount={totalCount}
              visibleExisting={visibleExisting}
            />
          );
        })()}
        {images.some((img) => img.error) && (
          <div className="mt-3 space-y-1">
            {images
              .filter((img) => img.error)
              .map((img) => (
                <p
                  key={img.localId}
                  className="text-xs"
                  style={{ color: PRIMARY }}
                >
                  {img.file.name}: {nodeOf(img.error)}
                </p>
              ))}
          </div>
        )}
        <FieldError msg={errors.images} />
      </div>
    </SectionCard>
  );
}
