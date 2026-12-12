"use client";

import React, { useState, useEffect, useMemo } from "react";
import type { ChangeEvent, FormEvent } from "react";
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

  // The Search button applies the query at once instead of waiting for the debounce.
  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setDebouncedSearchQuery(searchQuery);
    document.getElementById("all-brands")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Filter brands by search query only
  // (`brand.name.toLowerCase()` threw for a null brand or non-string name; kept)
  const searched = filterList(initialBrands, (brand) => requireString(fieldsOf(brand).name).toLowerCase().includes(debouncedSearchQuery.toLowerCase()));
  const filteredBrands = letter ? searched.filter((entry) => firstLetter(fieldsOf(entry)) === letter) : searched;

  // Letters that have at least one brand, so empty ones can be disabled.
  const usedLetters = useMemo(() => new Set(filterList(initialBrands, () => true).map((entry) => firstLetter(fieldsOf(entry)))), [initialBrands]);

  const seo = rec(seoData);
  const isFiltering = Boolean(debouncedSearchQuery || letter);
  const totalBrands = filterList(initialBrands, () => true).length;
  const popular = filterList(initialBrands, () => true).slice(0, 5);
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
      {/* Hero: title + search. Image is a static asset until the API serves one. */}
      <section className="relative isolate mb-6 lg:mb-8 overflow-hidden rounded-3xl bg-[radial-gradient(70%_120%_at_72%_55%,#1FA58A_0%,#0E6E5E_38%,#0A4F45_70%,#073A33_100%)] text-white">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
        <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,48%)_minmax(0,52%)]">
          <div className="px-5 pt-7 sm:px-8 sm:pt-9 lg:py-12 lg:pl-12 lg:pr-0 xl:pl-14">
            <p className="flex items-center gap-2 text-[9px] sm:text-xs xl:text-sm 2xl:text-base font-medium uppercase tracking-wide text-white/90">
              <span aria-hidden className="hidden sm:block h-px w-7 bg-white/70" />
              <span className="whitespace-nowrap">Original products</span>
              <span aria-hidden className="text-white/60">|</span>
              <span className="whitespace-nowrap">Authentic brands</span>
              <span aria-hidden className="text-white/60">|</span>
              <span className="whitespace-nowrap">Trusted store</span>
              <span aria-hidden className="hidden sm:block h-px w-7 bg-white/70" />
            </p>
            <h1 className="mt-3 lg:mt-4 text-[1.9rem] sm:text-5xl lg:text-[2.35rem] xl:text-[2.8rem] 2xl:text-[4.1rem] lg:whitespace-nowrap font-black uppercase leading-[1.02] tracking-tight [text-shadow:0_3px_12px_rgba(0,0,0,0.25)]">
              Authorized brands
              <span className="block bg-gradient-to-b from-[#FF9B7E] to-[#E8603F] bg-clip-text text-transparent [text-shadow:none] drop-shadow-[0_3px_8px_rgba(0,0,0,0.25)]">Official directory</span>
            </h1>
            <form role="search" onSubmit={submitSearch} className="mt-5 lg:mt-7 flex max-w-xl 2xl:max-w-2xl items-center gap-2 rounded-full bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.25)] ring-4 ring-white/15">
              <IoSearchOutline className="ml-3 shrink-0 text-xl lg:text-2xl text-gray-500" aria-hidden />
              <input
                type="search"
                placeholder="Search Brands..."
                aria-label="Search brands"
                value={searchQuery}
                onChange={handleSearch}
                className="min-w-0 flex-1 bg-transparent px-1 py-2 lg:py-2.5 text-sm md:text-base lg:text-lg text-gray-900 placeholder:text-gray-500 focus:outline-none"
              />
              <button type="submit" className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-b from-[#F47A5E] to-[#E0563A] px-4 py-2 lg:px-7 lg:py-2.5 text-sm lg:text-base font-semibold text-white shadow-md hover:brightness-110">
                Search <ArrowRight className="size-4" />
              </button>
            </form>

            {/* Popular brands: quick links to the first brands in the API's order */}
            {popular.length > 0 && (
              <div className="mt-4 lg:mt-5 flex flex-wrap items-center gap-1.5 lg:gap-2">
                <span className="mr-1 text-xs lg:text-sm font-medium text-white/70">Popular:</span>
                {popular.map((entry) => {
                  const brand = fieldsOf(entry);
                  return (
                    <PreFetchLink
                      key={idKey(entry)}
                      href={brandHref(brand)}
                      prefetch={false}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs lg:text-sm font-medium text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0D7A6F]"
                    >
                      {nodeOf(brand.name)}
                    </PreFetchLink>
                  );
                })}
              </div>
            )}

            {/* Trust points */}
            <ul className="mt-6 lg:mt-8 grid max-w-xl 2xl:max-w-2xl grid-cols-3 divide-x divide-white/15 rounded-2xl bg-black/15 py-3 lg:py-4 ring-1 ring-white/10">
              {[
                { value: `${totalBrands}+`, label: "Global brands" },
                { value: "100%", label: "Genuine products" },
                { value: "Official", label: "Brand warranty" },
              ].map((item) => (
                <li key={item.label} className="px-2 text-center">
                  <p className="text-base sm:text-xl lg:text-2xl 2xl:text-3xl font-extrabold text-white">{item.value}</p>
                  <p className="mt-0.5 text-[10px] sm:text-xs lg:text-sm text-white/65">{item.label}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-[820px] px-3 pb-2 lg:py-6 lg:pr-6">
            {/* soft spotlight behind the products */}
            <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5FF0C8]/25 blur-3xl" />
            <Image src="/brands/brands-hero.png" alt="Authorized brand products at TEKZO" width={1087} height={751} priority sizes="(max-width: 1024px) 100vw, 54vw" className="h-auto w-full" />
          </div>
        </div>
      </section>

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
