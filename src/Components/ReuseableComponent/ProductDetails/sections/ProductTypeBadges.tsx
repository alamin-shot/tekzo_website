import { nodeOf } from "@/lib/render";
import Image from "next/image";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

type ProductTypeBadgesProps = Pick<ReturnType<typeof useProductDetails>, "pd">;

export default function ProductTypeBadges({ pd }: ProductTypeBadgesProps) {
  return (
    <>
      {nodeOf(pd?.official_warranty && (
        <Image
          src={"/official-logoo.webp"}
          alt="warranty logo"
          width={120}
          height={120}
          className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
        />
      ))}
      {nodeOf(pd?.is_unofficial && (
        <Image
          src={"/unofficial-iconn.webp"}
          alt="warranty logo"
          width={120}
          height={120}
          className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
        />
      ))}
      {nodeOf(pd?.is_chinese && (
        <Image
          src={"/Chinese.svg"}
          alt="warranty logo"
          width={120}
          height={120}
          className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
        />
      ))}
      {nodeOf((pd?.is_refurbished || pd?.is_Refurbished) && (
        <Image
          src={"/Refurbish.webp"}
          alt="warranty logo"
          width={120}
          height={120}
          className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
        />
      ))}
    </>
  );
}
