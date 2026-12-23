import Image from "next/image";
import { MdVerified } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import type { useBrandsWithFilter } from "@/Components/Brands/BrandsWithFilter/hooks/useBrandsWithFilter";

type TitleSearchBarProps = Pick<
  ReturnType<typeof useBrandsWithFilter>,
  | "searchQuery" | "handleSearch"
>;

export default function TitleSearchBar({ searchQuery, handleSearch }: TitleSearchBarProps) {
  return (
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
  );
}
