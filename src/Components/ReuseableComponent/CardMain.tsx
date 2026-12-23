"use client";

import type { CardMainProps } from "@/types/props/catalog";
import { useCardMain } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMain";
import CardContent from "@/Components/ReuseableComponent/CardMain/CardContent";
import ImagePanel from "@/Components/ReuseableComponent/CardMain/ImagePanel";
import { CartModal } from "@/Components/ReuseableComponent/CardMain/cardMain.lazy";
import BadgeSection from "@/Components/ReuseableComponent/CardMain/BadgeSection";

const CardMain = ({
  name,
  category,
  badge,
  currentPrice: rawCurrentPrice,
  originalPrice: rawOriginalPrice,
  discountPercentage,
  preOrderPrice: preOrderPriceProp,
  isPreOrder: isPreOrderProp,
  isUpcoming: isUpcomingProp,
  image,
  isStock,
  productData,
  link,
  from,
  quantity,
  brandName,
  brandLink,
  categoryLink,
  fromCategory,
  categoryName,
  offerLink,
  offerName,
  categoryPageLink,
  categoryPageName,
  product,
  priceRange,
  // Some pages (e.g. categories) have no h2 between their h1 and this card
  // grid, so the product name needs to render one level up to keep headings
  // sequential — see SingleCategory.jsx's h1 -> CardMain h3 skip.
  titleAs: TitleTag = "h3",
}: CardMainProps) => {
  const cardMain = useCardMain({
    product, productData, link, image, rawCurrentPrice, rawOriginalPrice, isPreOrderProp,
    preOrderPriceProp, isUpcomingProp, isStock, from, badge, categoryPageLink, category,
    discountPercentage, fromCategory, brandLink, quantity,
  });
  const {
    p, hasStripContent, shownBadge, brand, couponCond, isUpcoming, currentPrice,
    preOrderPrice, originalPrice, isPreOrder, hasOpenedCart, isModalOpen, setIsModalOpen,
  } = cardMain;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl xl:rounded-3xl bg-[#F4F5F6] border border-gray-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.1)]">
      {/* Image panel (white): points, warranty, gift/offer/TEKZO Care sit on it; the label notch cuts into its corner */}
      <ImagePanel
        cardMain={cardMain}
        p={p}
        from={from}
        image={image}
        name={name}
        fromCategory={fromCategory}
        categoryLink={categoryLink}
        categoryName={categoryName}
        offerLink={offerLink}
        offerName={offerName}
        categoryPageLink={categoryPageLink}
        categoryPageName={categoryPageName}
        brandLink={brandLink}
        brandName={brandName}
        category={category}
      />

      {/* Badge, pre-owned brand + quantity, coupon */}
      {hasStripContent ? (
        <BadgeSection
          shownBadge={shownBadge}
          from={from}
          quantity={quantity}
          brand={brand}
          couponCond={couponCond}
          p={p}
        />
      ) : null}

      {/* Card content */}
      <CardContent
        cardMain={cardMain}
        TitleTag={TitleTag}
        name={name}
        from={from}
        priceRange={priceRange}
        isStock={isStock}
        link={link}
      />
      {hasOpenedCart && <CartModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} name={name} currentPrice={currentPrice} image={image} slug={link} />}
    </div>
  );
};

export default CardMain;
