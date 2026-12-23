import { PRIMARY, SECONDARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import UploadedImageTiles from "@/Components/SellYourDevice/UploadedImageTiles";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

interface TapAddPhotosItemProps {
  sellYourDevice: ReturnType<typeof useSellYourDevice>;
  totalCount: number;
  visibleExisting: unknown[];
}

export default function TapAddPhotosItem({ sellYourDevice, totalCount, visibleExisting }: TapAddPhotosItemProps) {
  const {
    imageInputRef, handleImages, imageError, removeExistingImage, images, removeImage,
  } = sellYourDevice;

  return (
    <>
      {totalCount < 8 && (
        <div
          className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer hover:opacity-80 transition mb-4"
          style={{ borderColor: PRIMARY, background: "#fff8f5" }}
          onClick={() => imageInputRef.current?.click()}
        >
          <div
            className="w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${PRIMARY}22, ${SECONDARY}22)`,
            }}
          >
            <svg
              className="w-6 h-6"
              style={{ color: PRIMARY }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <p
            className="text-sm font-semibold"
            style={{ color: PRIMARY }}
          >
            Tap to add photos
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {totalCount}/8 uploaded · Min 3 required
          </p>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImages}
          />
        </div>
      )}

      {imageError && (
        <p className="text-xs mb-3" style={{ color: PRIMARY }}>
          {imageError}
        </p>
      )}

      {totalCount > 0 && (
        <UploadedImageTiles
          visibleExisting={visibleExisting}
          removeExistingImage={removeExistingImage}
          images={images}
          removeImage={removeImage}
        />
      )}
    </>
  );
}
