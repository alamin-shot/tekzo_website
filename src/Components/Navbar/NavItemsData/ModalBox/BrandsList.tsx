import { mapOpt } from "@/lib/json";
import { keyOf } from "@/Components/Navbar/NavItemsData/ModalBox/modalBox.helpers";
import ItemMerge from "@/Components/Navbar/NavItemsData/ItemMerge";
import Link from "next/link";
import Image from "next/image";
import type { NavImageItem } from "@/types/nav";

interface BrandsListProps {
  title: string;
  brands: unknown;
  setIsHovered: (value: boolean) => void;
  partners: NavImageItem[];
}

export default function BrandsList({ title, brands, setIsHovered, partners }: BrandsListProps) {
  return (
    <div className="grid grid-cols-6 ">
      {title === "brand" &&
        mapOpt(brands, (item) => (
          <div key={keyOf(item)} onClick={() => setIsHovered(false)}>
            <ItemMerge item={item} name={"brand"}></ItemMerge>
          </div>
        ))}
      {title === "partners" &&
        partners.map((item, index) => (
          <Link prefetch={false} key={index} href={item.link} className="flex flex-col items-center group" onClick={() => setIsHovered(false)}>
            <Image src={item.image} alt={item.name} width={80} height={80} className="w-15 h-15 group-hover:scale-105 transition-transform duration-200" />
            <span className="mt-2 text-sm group-hover:scale-105 transition-transform duration-200">{item.name}</span>
          </Link>
        ))}
    </div>
  );
}
