import Image from "next/image";
import { MdVerified } from "react-icons/md";

// Shop header: logo + title. Brand selection moved into the centralized
// catalog filter sidebar (Components/Catalog/CatalogLayout), which replaced the
// brand pill wall and the brand-only "Search brands..." box that used to live here.
export default function ShopHeaderWithFilter() {
  return (
    <div className="flex items-center gap-3 lg:gap-4">
      <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 shadow-sm">
        <Image src="/sidebar-icons/shop.png" alt="Shop" width={60} height={60} className="object-contain w-full" />
      </div>
      <div className="flex items-center gap-2">
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900">TEKZO Shop</h1>
        <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
      </div>
    </div>
  );
}
