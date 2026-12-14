"use client";

import React, { useState, useEffect, useMemo } from "react";
import type { ChangeEvent } from "react";
import Image from "next/image";
import { MdVerified } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { ArrowRight, Store } from "lucide-react";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { BrandsWithFilterProps } from "@/types/props/brand";
import { fieldsOf, filterList, lowerOpt, rec, requireString } from "@/lib/json";
import { idKey, nodeOf, str } from "@/lib/render";
import { mediaSrc } from "@/lib/media";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const FLAGSHIP_COUNT = 5;

type Brand = ReturnType<typeof fieldsOf>;

const firstLetter = (brand: Brand) => {
  const c = (str(brand.name) ?? "").trim().charAt(0).toUpperCase();
  return c >= "A" && c <= "Z" ? c : "#";
};

const brandHref = (brand: Brand) => `/brands/${lowerOpt(brand?.slug)}`;

/** Brand logo tile; falls back to the brand's initial when there is no logo. */
const Logo = ({ brand, className }: { brand: Brand; className: string }) =>
  brand.primary_logo ? (
    <div className={`overflow-hidden rounded-xl bg-white ring-1 ring-gray-200 ${className}`}>
      <Image src={mediaSrc(brand.primary_logo)} alt={`${str(brand.name) ?? ""} logo`} fill sizes="80px" className="object-contain p-1.5" />
    </div>
  ) : (
    <div className={`flex items-center justify-center rounded-xl bg-[#0D7A6F] font-bold text-white ${className}`}>{firstLetter(brand)}</div>
  );

const BrandsWithFilter = ({ initialBrands, seoData }: BrandsWithFilterProps) => {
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

  return (
    <>
      {/* Title & Search Bar Section */}
      <div className="flex items-center gap-3 lg:gap-4 flex-1 mb-6">
        {/* Logo */}
        <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm">
          <Image src="/sidebar-icons/brand.png" alt="Brands" width={60} height={60} className="object-contain w-full" />
        </div>

        {/* Title */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900">All Brands</h1>
            <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
          </div>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex items-center relative">
          <input
            type="text"
            placeholder="Search brands..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-64 px-4 py-2 pr-10 bg-dark border  border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-teal-300 focus:border-transparent transition-all"
          />
          <IoSearchOutline className="absolute right-3 text-gray-400 text-xl pointer-events-none" />
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden mb-4 relative">
        <input
          type="text"
          placeholder="Search brands..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-full px-4 py-2 pr-10 border bg-dark  border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-teal-300 focus:border-transparent transition-all"
        />
        <IoSearchOutline className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl pointer-events-none" />
      </div>

      {/* Flagship stores: the first brands in the API's order */}
      {flagship.length > 0 && (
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
      )}

      {/* A–Z filter */}
      <div id="all-brands" className="mb-4 lg:mb-6 scroll-mt-24">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-lg lg:text-2xl font-bold text-gray-900">All brands</h2>
          <p className="text-xs lg:text-sm text-gray-500">
            {filteredBrands.length} {filteredBrands.length === 1 ? "brand" : "brands"}
          </p>
        </div>
        <div className="flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filter brands by first letter">
          <button
            type="button"
            onClick={() => setLetter(null)}
            aria-pressed={letter === null}
            className={`h-8 shrink-0 cursor-pointer rounded-lg px-3 text-xs font-semibold ${letter === null ? "bg-[#0D7A6F] text-white" : "bg-[#F4F6F8] text-gray-700 hover:bg-gray-200"}`}
          >
            All
          </button>
          {LETTERS.map((l) => {
            const enabled = usedLetters.has(l);
            return (
              <button
                key={l}
                type="button"
                disabled={!enabled}
                onClick={() => setLetter(letter === l ? null : l)}
                aria-pressed={letter === l}
                className={`size-8 shrink-0 rounded-lg text-xs font-semibold ${
                  letter === l ? "bg-[#0D7A6F] text-white" : enabled ? "cursor-pointer bg-[#F4F6F8] text-gray-700 hover:bg-gray-200" : "cursor-default bg-transparent text-gray-300"
                }`}
              >
                {l}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands Grid */}
      {filteredBrands.length === 0 ? (
        <div className="text-center col-span-full py-10 text-gray-500">No brands found.</div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-5">
          {firstHalf.map(card)}

          {/* Info Banner in the middle - Only show when not searching */}
          {nodeOf(
            showBanner && (
              <div className="w-full h-30 lg:h-50 xl:h-60 overflow-hidden col-span-2 lg:col-span-3 xl:col-span-4">
                <Image src={mediaSrc(seo?.info_banner)} alt={str(seo?.title || "Brand Banner") ?? ""} width={1600} height={300} sizes="100vw" className="w-full h-full object-cover rounded-2xl lg:rounded-3xl" />
              </div>
            ),
          )}

          {secondHalf.map(card)}
        </div>
      )}
    </>
  );
};

export default BrandsWithFilter;
