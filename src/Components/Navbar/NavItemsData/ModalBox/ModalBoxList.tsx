import { mapOpt } from "@/lib/json";
import { keyOf } from "@/Components/Navbar/NavItemsData/ModalBox/modalBox.helpers";
import ItemMerge from "@/Components/Navbar/NavItemsData/ItemMerge";
import Link from "next/link";
import Image from "next/image";
import type { NavImageItem } from "@/types/nav";

interface ModalBoxListProps {
  title: "company profile" | "categories";
  categories: unknown;
  setIsHovered: (value: boolean) => void;
  companyProfile: NavImageItem[];
}

export default function ModalBoxList({ title, categories, setIsHovered, companyProfile }: ModalBoxListProps) {
  return (
    <div className="grid grid-cols-3 lg:grid-cols-6 xl:grid-cols-7 gap-y-12 pb-10 ">
      {/* Categories */}
      {title === "categories" &&
        mapOpt(categories, (item) => (
          <div key={keyOf(item)} className="" onClick={() => setIsHovered(false)}>
            {/* <ItemMergeCategory item={item}></ItemMergeCategory> */}
            <ItemMerge item={item} name={"categories"}></ItemMerge>
          </div>
        ))}

      {/* Company Profile */}
      {title === "company profile" &&
        companyProfile.map((item, index) => (
          <Link prefetch={false} key={index} href={item.link} className="flex flex-col items-center group" onClick={() => setIsHovered(false)}>
            <Image src={item.image} alt={item.name} width={80} height={80} className="w-15 h-15 group-hover:scale-105 transition-transform duration-200" />
            <span className="mt-2 text-sm group-hover:scale-105 transition-transform duration-200">{item.name}</span>
          </Link>
        ))}
    </div>
  );
}
