"use client";

import Image from "next/image";
import { IoSearchOutline } from "react-icons/io5";
import type { BrandsWithFilterProps } from "@/types/props/brand";
import { nodeOf, str } from "@/lib/render";
import { mediaSrc } from "@/lib/media";
import { useBrandsWithFilter } from "@/Components/Brands/BrandsWithFilter/hooks/useBrandsWithFilter";
import TitleSearchBar from "@/Components/Brands/BrandsWithFilter/TitleSearchBar";
import AllBrandsList from "@/Components/Brands/BrandsWithFilter/AllBrandsList";
import FlagshipStoresList from "@/Components/Brands/BrandsWithFilter/FlagshipStoresList";

const BrandsWithFilter = ({ initialBrands, seoData }: BrandsWithFilterProps) => {
  const {
    searchQuery, handleSearch, flagship, filteredBrands, setLetter, letter, usedLetters,
    firstHalf, card, showBanner, seo, secondHalf,
  } = useBrandsWithFilter({ initialBrands, seoData });

  return (
    <>
      {/* Title & Search Bar Section */}
      <TitleSearchBar searchQuery={searchQuery} handleSearch={handleSearch} />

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
        <FlagshipStoresList flagship={flagship} />
      )}

      {/* A–Z filter */}
      <AllBrandsList
        filteredBrands={filteredBrands}
        setLetter={setLetter}
        letter={letter}
        usedLetters={usedLetters}
      />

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
