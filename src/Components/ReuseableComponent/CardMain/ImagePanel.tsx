import Image from "next/image";
import { nodeOf } from "@/lib/render";
import BottomLeftSection from "@/Components/ReuseableComponent/CardMain/BottomLeftSection";
import type { ImagePanelProps } from "@/types/components/ReuseableComponent/CardMain/ImagePanel/imagePanel.types";
import BottomRightPanel from "@/Components/ReuseableComponent/CardMain/ImagePanel/BottomRightPanel";
import ImageBody from "@/Components/ReuseableComponent/CardMain/ImagePanel/ImageBody";

export default function ImagePanel({
  cardMain,
  p,
  from,
  image,
  name,
  fromCategory,
  categoryLink,
  categoryName,
  offerLink,
  offerName,
  categoryPageLink,
  categoryPageName,
  brandLink,
  brandName,
  category,
}: ImagePanelProps) {
  const {
    warrantyBadge, imageLoaded, productHref, imageRef, setImageLoaded, hasLabel,
    categoryPageCond, categoryCond,
  } = cardMain;

  return (
    <div className="relative bg-white rounded-t-2xl xl:rounded-t-3xl">
      {p?.official_warranty ? (
        <Image src={"/official-logoo.webp"} alt="warranty logo" width={120} height={39} priority={false} className={warrantyBadge} />
      ) : (
        nodeOf(p?.official_warranty)
      )}
      {p?.is_unofficial ? (
        <Image src={"/unofficial-iconn.webp"} alt="warranty logo" width={120} height={39} priority={false} className={warrantyBadge} />
      ) : (
        nodeOf(p?.is_unofficial)
      )}
      {p?.is_chinese ? <Image src={"/Chinese.svg"} alt="warranty logo" width={120} height={45} priority={false} className={warrantyBadge} /> : nodeOf(p?.is_chinese)}
      {p?.is_refurbished ? (
        <Image src={"/Refurbish.webp"} alt="warranty logo" width={120} height={39} priority={false} className={warrantyBadge} />
      ) : (
        nodeOf(p?.is_refurbished)
      )}

      {p?.purchase_point ? (
        <div className="absolute top-2 left-2 lg:top-3 lg:left-3 z-10 flex items-center gap-0.5 lg:gap-1 rounded-full bg-[#F4F5F6] pl-1 pr-1.5 lg:pl-1.5 lg:pr-2.5 py-0.5 lg:py-1">
          <Image src={"/pointCardLogo.svg"} alt="warranty logo" width={24} height={27} priority={false} className="w-2.5 lg:w-4 2xl:w-5" />
          <div className="leading-tight">
            <p className="text-[6px] lg:text-[10px] 2xl:text-[11px] text-gray-500">Get</p>
            <p className="text-[6px] lg:text-[11px] 2xl:text-[12px] text-gray-800 font-semibold">{nodeOf(p?.purchase_point)} Points</p>
          </div>
        </div>
      ) : (
        // 0 points printed a stray "0" above the picture
        null
      )}

      <ImageBody
        imageLoaded={imageLoaded}
        productHref={productHref}
        from={from}
        imageRef={imageRef}
        image={image}
        name={name}
        setImageLoaded={setImageLoaded}
      />

      {/* bottom-left: gift pill, then the TEKZO Care and offer stamps */}
      {p?.gift || p?.is_offer || p?.is_care ? (
        <BottomLeftSection p={p} />
      ) : null}

      {/* bottom-right: the card's label (category, or brand/offer name on those pages) in a notch curved into the image panel */}
      {hasLabel ? (
        <BottomRightPanel
          fromCategory={fromCategory}
          categoryLink={categoryLink}
          categoryName={categoryName}
          from={from}
          offerLink={offerLink}
          offerName={offerName}
          categoryPageCond={categoryPageCond}
          categoryPageLink={categoryPageLink}
          categoryPageName={categoryPageName}
          brandLink={brandLink}
          brandName={brandName}
          categoryCond={categoryCond}
          category={category}
        />
      ) : null}
    </div>
  );
}
