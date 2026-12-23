import { useState, useEffect, type ChangeEvent, useMemo } from "react";
import { filterList, requireString, fieldsOf, rec } from "@/lib/json";
import {
  firstLetter,
  brandHref,
} from "@/Components/Brands/BrandsWithFilter/brandsWithFilter.helpers";
import { FLAGSHIP_COUNT } from "@/Components/Brands/BrandsWithFilter/brandsWithFilter.data";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { idKey, str, nodeOf } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { Logo } from "@/Components/Brands/BrandsWithFilter/Logo";
import { MdVerified } from "react-icons/md";
import { ArrowRight } from "lucide-react";

interface UseBrandsWithFilterParams {
  initialBrands: unknown;
  seoData: unknown;
}

export function useBrandsWithFilter({ initialBrands, seoData }: UseBrandsWithFilterParams) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [letter, setLetter] = useState<string | null>(null);

  // Debounce search query with 500ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // Filter brands by search query only
  // (`brand.name.toLowerCase()` threw for a null brand or non-string name; kept)
  const searched = filterList(initialBrands, (brand) => requireString(fieldsOf(brand).name).toLowerCase().includes(debouncedSearchQuery.toLowerCase()));
  const filteredBrands = letter ? searched.filter((entry) => firstLetter(fieldsOf(entry)) === letter) : searched;

  // Letters that have at least one brand, so empty ones can be disabled.
  const usedLetters = useMemo(() => new Set(filterList(initialBrands, () => true).map((entry) => firstLetter(fieldsOf(entry)))), [initialBrands]);

  const seo = rec(seoData);
  const isFiltering = Boolean(debouncedSearchQuery || letter);
  const flagship = isFiltering ? [] : filteredBrands.slice(0, FLAGSHIP_COUNT);

  // Only show banner if not searching
  const showBanner = !isFiltering && seo?.info_banner;

  // Split brands for layout with info banner in the middle (only when not searching)
  const leng = filteredBrands.length;
  const midPoint = showBanner ? Math.ceil(leng / 2 / 4) * 4 : leng;
  const firstHalf = filteredBrands.slice(0, midPoint);
  const secondHalf = filteredBrands.slice(midPoint);


  const card = (entry: unknown) => {
    const brand = fieldsOf(entry);
    return (
      <PreFetchLink
        key={idKey(entry)}
        href={brandHref(brand)}
        prefetch={false}
        className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.1)] hover:ring-[#0D7A6F]/40"
      >
        <div className="relative h-24 sm:h-32 lg:h-40 overflow-hidden bg-[#F4F6F8]">
          <Image
            src={mediaSrc(brand.shop_banner || "/all-product-banner.webp")}
            alt={str(brand.name) ?? ""}
            fill
            sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="relative flex flex-1 flex-col gap-1 px-3 pb-3 pt-7 lg:px-4 lg:pb-4 lg:pt-9">
          <Logo brand={brand} className="absolute -top-6 left-3 lg:-top-8 lg:left-4 size-12 lg:size-16 shadow-sm" />
          <div className="flex items-center gap-1 min-w-0">
            <h2 className="truncate text-sm lg:text-base font-bold text-gray-900">{nodeOf(brand.name)}</h2>
            <MdVerified className="shrink-0 text-[#0D7A6F]" aria-label="Verified brand" />
          </div>
          {brand.tagline ? <p className="line-clamp-1 text-[11px] lg:text-xs text-gray-500">{nodeOf(brand.tagline)}</p> : null}
          <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs lg:text-sm font-semibold text-[#E06D53] group-hover:gap-2 transition-all">
            View Products <ArrowRight className="size-3.5" />
          </span>
        </div>
      </PreFetchLink>
    );
  };

  return {
    searchQuery, handleSearch, flagship, filteredBrands, setLetter, letter, usedLetters,
    firstHalf, card, showBanner, seo, secondHalf,
  };
}
