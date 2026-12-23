import { idKey, str, nodeOf } from "@/lib/render";
import { fieldsOf } from "@/lib/json";
import { PRIMARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type UploadedImageTilesProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "removeExistingImage" | "images" | "removeImage"
> & {
  visibleExisting: unknown[];
};

export default function UploadedImageTiles({ visibleExisting, removeExistingImage, images, removeImage }: UploadedImageTilesProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {visibleExisting.map((img, i) => (
        <div
          key={idKey(img)}
          className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 shadow-sm group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- uploaded photo from any storage host; next/image only allows hosts in remotePatterns */}
          <img
            src={str(fieldsOf(img).url)}
            alt={`Photo ${i + 1}`}
            className="w-full h-full object-cover"
          />
          {i === 0 && (
            <span
              className="absolute bottom-0 left-0 right-0 text-center text-white text-[8px] lg:text-xs py-0.5 lg:py-1 font-medium"
              style={{ background: `${PRIMARY}cc` }}
            >
              Cover
            </span>
          )}
          <button
            type="button"
            onClick={() => removeExistingImage(fieldsOf(img).id)}
            className="absolute top-1 right-1 w-4 h-4 lg:w-5 lg:h-5 rounded-full bg-red-500 text-white text-[10px] lg:text-xs flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition"
          >
            ✕
          </button>
        </div>
      ))}
      {images.map((img, i) => (
        <div
          key={img.localId}
          className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 shadow-sm group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- local blob: preview of a new upload; next/image cannot optimize it */}
          <img
            src={img.url}
            alt={`Photo ${visibleExisting.length + i + 1}`}
            className="w-full h-full object-cover"
          />
          {nodeOf((img.uploading || img.error) && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              {img.uploading ? (
                <span className="text-white text-[10px] lg:text-xs font-semibold">
                  {nodeOf(img.progress)}%
                </span>
              ) : (
                <span className="text-white text-[9px] lg:text-xs font-semibold text-center px-1">
                  Failed
                </span>
              )}
            </div>
          ))}
          {visibleExisting.length === 0 &&
            i === 0 &&
            !img.uploading &&
            !img.error && (
              <span
                className="absolute bottom-0 left-0 right-0 text-center text-white text-[8px] lg:text-xs py-0.5 lg:py-1 font-medium"
                style={{ background: `${PRIMARY}cc` }}
              >
                Cover
              </span>
            )}
          <button
            type="button"
            onClick={() => removeImage(img.localId)}
            className="absolute top-1 right-1 w-4 h-4 lg:w-5 lg:h-5 rounded-full bg-red-500 text-white text-[10px] lg:text-xs flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
