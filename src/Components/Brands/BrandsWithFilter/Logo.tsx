import type { Brand } from "@/Components/Brands/BrandsWithFilter/brandsWithFilter.data";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str } from "@/lib/render";
import { firstLetter } from "@/Components/Brands/BrandsWithFilter/brandsWithFilter.helpers";

/** Brand logo tile; falls back to the brand's initial when there is no logo. */
export const Logo = ({ brand, className }: { brand: Brand; className: string }) =>
  brand.primary_logo ? (
    <div className={`overflow-hidden rounded-xl bg-white ring-1 ring-gray-200 ${className}`}>
      <Image src={mediaSrc(brand.primary_logo)} alt={`${str(brand.name) ?? ""} logo`} fill sizes="80px" className="object-contain p-1.5" />
    </div>
  ) : (
    <div className={`flex items-center justify-center rounded-xl bg-[#0D7A6F] font-bold text-white ${className}`}>{firstLetter(brand)}</div>
  );
