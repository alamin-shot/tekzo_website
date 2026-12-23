import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import type { JsonRecord } from "@/types/json";

interface CategoryPanelProps {
  seo: JsonRecord;
}

export default function CategoryPanel({ seo }: CategoryPanelProps) {
  return (
    <div className="w-full h-30 lg:h-50 xl:h-60 my-4 lg:my-6 xl:my-8 overflow-hidden">
      <Image
        src={mediaSrc(seo.info_banner)}
        alt={str(seo?.title || "Brand Banner") ?? ""}
        width={4000}
        height={3000}
        className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
      />
    </div>
  );
}
