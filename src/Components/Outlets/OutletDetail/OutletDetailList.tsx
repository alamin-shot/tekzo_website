import { nodeOf, str, keyFrom } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { lengthStrict, mapList, fieldsOf } from "@/lib/json";
import type { JsonRecord } from "@/types/json";

interface OutletDetailListProps {
  mainImage: unknown;
  outlet: JsonRecord;
  galleryImages: {};
}

export default function OutletDetailList({ mainImage, outlet, galleryImages }: OutletDetailListProps) {
  return (
    <section className="mb-10 lg:mb-15 space-y-4 lg:space-y-6">
      {/* Main image */}
      {nodeOf(mainImage && (
        <div className="relative w-full h-[200px] md:h-[600px] overflow-hidden rounded-3xl lg:rounded-[40px] group bg-gray-200">
          <Image
            src={mediaSrc(mainImage)}
            alt={str(outlet.name) ?? ""}
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover transition-all duration-[2s] group-hover:scale-105"
          />
        </div>
      ))}

      {/* Gallery images */}
      {Number(lengthStrict(galleryImages)) > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {mapList(galleryImages, (img, i) => (
            <div
              key={keyFrom(fieldsOf(img).id ?? i)}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:rounded-[40px] group bg-gray-100 border border-gray-50 shadow-sm"
            >
              <Image
                src={mediaSrc(fieldsOf(img).image_url)}
                alt={str(fieldsOf(img).alt_text ?? outlet.name) ?? ""}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
