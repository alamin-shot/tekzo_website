import Link from "next/link";
import { MdArrowForwardIos } from "react-icons/md";
import { nodeOf } from "@/lib/render";
import type { useCard } from "@/Components/ReuseableComponent/Card/hooks/useCard";

type CardPanelProps = Pick<ReturnType<typeof useCard>, "setIsModalOpen"> & {
  from: unknown;
  link: unknown;
  isStock: unknown;
};

export default function CardPanel({ from, link, isStock, setIsModalOpen }: CardPanelProps) {
  return (
    <div className="w-[69%]">
      {from === "preOwned" ? (
        /* Pre-owned Button: Navigates instead of opening Modal */
        <Link
          href={`/used-device/${link}`}
          className={`relative inline-block p-[1px] md:p-[2px] rounded-full overflow-hidden transition-all duration-300 active:translate-y-0.5 active:shadow-xl w-full group ${
                isStock
                  ? "gradient cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
        >
          <div className="bg-white rounded-full w-full h-full py-1 md:py-2.5 xl:py-3 px-8 flex justify-center items-center relative">
            <span
              className={`text-[10px] md:text-sm xl:text-base font-semibold md:font-bold capitalize whitespace-nowrap ${
                    isStock
                      ? "bg-clip-text text-transparent gradient bg-fixed"
                      : "text-gray-500"
                  }`}
            >
              {isStock ? "View Details" : "Out of Stock"}
            </span>

            {isStock ? (
              <MdArrowForwardIos className="absolute right-3 md:right-5 text-xs md:text-base xl:text-lg text-secondary" />
            ) : (
              nodeOf(isStock)
            )}
          </div>
        </Link>
      ) : (
        /* Standard Product Button: Opens Modal */
        <button
          onClick={() => isStock && setIsModalOpen(true)}
          className={`relative p-[1px] md:p-[2px] rounded-full overflow-hidden transition-all duration-300 active:translate-y-0.5 active:shadow-xl w-full group ${
                isStock
                  ? "gradient cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
          disabled={!isStock}
        >
          <div className="bg-white rounded-full w-full h-full py-1 md:py-2.5 xl:py-3 px-8 flex justify-center items-center relative">
            <span
              className={`text-[10px] md:text-sm xl:text-base font-semibold md:font-bold capitalize whitespace-nowrap ${
                    isStock
                      ? "bg-clip-text text-transparent gradient bg-fixed"
                      : "text-gray-500"
                  }`}
            >
              {isStock ? "Add To Cart" : "Out of Stock"}
            </span>

            {isStock ? (
              <MdArrowForwardIos className="absolute right-3 md:right-5 text-xs md:text-base xl:text-lg text-secondary" />
            ) : (
              nodeOf(isStock)
            )}
          </div>
        </button>
      )}
    </div>
  );
}
