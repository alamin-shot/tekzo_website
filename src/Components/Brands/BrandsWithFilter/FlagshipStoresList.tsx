import { Store, ArrowRight } from "lucide-react";
import { fieldsOf } from "@/lib/json";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { idKey, nodeOf } from "@/lib/render";
import { brandHref } from "@/helpers/Brands/BrandsWithFilter/brandsWithFilter.helpers";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { Logo } from "@/Components/Brands/BrandsWithFilter/Logo";
import type { useBrandsWithFilter } from "@/hooks/Brands/BrandsWithFilter/useBrandsWithFilter";

type FlagshipStoresListProps = Pick<ReturnType<typeof useBrandsWithFilter>, "flagship">;

export default function FlagshipStoresList({ flagship }: FlagshipStoresListProps) {
  return (
    <section className="mb-8 lg:mb-10" aria-labelledby="flagship-heading">
      <div className="mb-3 lg:mb-4 flex items-center gap-2">
        <h2 id="flagship-heading" className="text-lg lg:text-2xl font-bold text-gray-900">Flagship brand stores</h2>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#E06D53]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E06D53]">
          <Store className="size-3" /> Live stores
        </span>
      </div>
      <div className="grid gap-3 lg:gap-4 grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {flagship.map((entry, i) => {
          const brand = fieldsOf(entry);
          const big = i === 0;
          return (
            <PreFetchLink
              key={idKey(entry)}
              href={brandHref(brand)}
              prefetch={false}
              className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-[#0B3D39] p-3 lg:p-5 text-white ${
                    big ? "col-span-2 row-span-2 min-h-[200px] lg:min-h-[360px]" : "min-h-[120px] lg:min-h-0"
                  }`}
            >
              <Image
                src={mediaSrc(brand.shop_banner || "/all-product-banner.webp")}
                alt=""
                fill
                loading={big ? "eager" : "lazy"}
                fetchPriority={big ? "high" : "auto"}
                sizes={big ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="flex items-end gap-2 lg:gap-3">
                <Logo brand={brand} className={`relative shrink-0 ${big ? "size-12 lg:size-16" : "size-9 lg:size-11"}`} />
                <div className="min-w-0">
                  <p className={`truncate font-bold ${big ? "text-lg lg:text-3xl" : "text-sm lg:text-base"}`}>{nodeOf(brand.name)}</p>
                  {big && brand.tagline ? <p className="line-clamp-1 text-xs lg:text-sm text-white/75">{nodeOf(brand.tagline)}</p> : null}
                </div>
              </div>
              <span
                className={`mt-2 lg:mt-3 inline-flex w-fit items-center gap-1 rounded-full font-semibold ${
                      big ? "bg-[#E06D53] px-4 py-2 text-xs lg:text-sm" : "text-[11px] lg:text-xs text-white/85"
                    }`}
              >
                {big ? "Explore Store" : "Explore"} <ArrowRight className="size-3.5" />
              </span>
            </PreFetchLink>
          );
        })}
      </div>
    </section>
  );
}
