import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import { Sparkles } from "lucide-react";
import type { JsonRecord } from "@/types/json";

interface ImageContainerProps {
  p: JsonRecord | undefined;
}

export default function ImageContainer({ p }: ImageContainerProps) {
  return (
    <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] overflow-hidden rounded-2xl lg:rounded-3xl shadow-sm border border-stone-200/60 lg:order-2">
      <Image
        src={mediaSrc(p?.image || "/blog.jpeg")}
        alt={str(p?.title || "Featured Blog") ?? ""}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="(max-width: 1024px) 100vw, 50vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold uppercase tracking-wider shadow-sm">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Featured Story</span>
      </div>
    </div>
  );
}
