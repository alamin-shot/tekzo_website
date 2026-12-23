import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, nodeOf, keyFrom } from "@/lib/render";
import { MdVerified } from "react-icons/md";
import { lengthStrict, mapList, fieldsOf } from "@/lib/json";
import type { useRefurbishedSlugDetail } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetail";

type HeaderProps = Pick<ReturnType<typeof useRefurbishedSlugDetail>, "handleBrandTabClick"> & {
  logo: unknown;
  title: unknown;
  tagline: unknown;
  brands: unknown;
  activeBrand: unknown;
};

export default function Header({
  logo,
  title,
  tagline,
  brands,
  handleBrandTabClick,
  activeBrand,
}: HeaderProps) {
  return (
    <div className="flex items-center lg:items-start gap-3 lg:gap-4 flex-1 mb-4">
      {/* Logo */}
      <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 shadow-sm">
        {logo ? (
          <Image
            src={mediaSrc(logo)}
            alt={str(title) ?? ""}
            width={60}
            height={60}
            className="object-contain w-full"
          />
        ) : (
          <Image
            src="/sidebar-icons/used-device.png"
            alt={str(title) ?? ""}
            width={60}
            height={60}
            className="object-contain w-full"
          />
        )}
      </div>

      {/* Title & Brand/Category Tabs */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900 capitalize">
            Refurbished {nodeOf(title)}
          </h1>
          <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
        </div>

        {nodeOf(tagline && (
          <p className="text-xs text-gray-500 italic mb-3">
            {nodeOf(tagline)}
          </p>
        ))}

        {/* Brand/Model Tabs */}
        {Number(lengthStrict(brands)) > 0 && (
          <div className="flex flex-wrap gap-1.5 lg:gap-2">
            <button
              onClick={() => handleBrandTabClick("all")}
              className={`px-4 py-1.5 text-xs lg:text-sm font-medium rounded-full cursor-pointer transition-all duration-150 select-none ${
                  !activeBrand
                    ? "text-white bg-secondary border border-secondary hover:bg-secondary/90"
                    : "text-gray-800 bg-white border border-gray-200 hover:border-gray-400 hover:text-black"
                }`}
            >
              All {nodeOf(title)}
            </button>

            {mapList(brands, (b) => (
              <button
                key={keyFrom(fieldsOf(b).id || fieldsOf(b).slug)}
                onClick={() => handleBrandTabClick(fieldsOf(b).slug)}
                className={`px-4 py-1.5 text-xs lg:text-sm font-medium rounded-full cursor-pointer transition-all duration-150 select-none ${
                    activeBrand === fieldsOf(b).slug
                      ? "text-white bg-secondary border border-secondary hover:bg-secondary/90"
                      : "text-gray-800 bg-white border border-gray-200 hover:border-gray-400 hover:text-black"
                  }`}
              >
                {nodeOf(fieldsOf(b).name)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
