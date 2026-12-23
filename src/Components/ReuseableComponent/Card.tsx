"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { CardProps } from "@/types/props/catalog";
import { nodeOf } from "@/lib/render";
import { useCard } from "@/Components/ReuseableComponent/Card/hooks/useCard";
import CardBody from "@/Components/ReuseableComponent/Card/CardBody";
import CardContent from "@/Components/ReuseableComponent/Card/CardContent";

// framer-motion + the modal UI only ship once the user actually opens it,
// instead of bloating every listing page's initial JS bundle.
const CartModal = dynamic(() => import("./CartModal"), { ssr: false });

const Card = ({
  name,
  category,
  categoryLink,
  badge,
  currentPrice: rawCurrentPrice,
  originalPrice: rawOriginalPrice,
  discountPercentage,
  rating,
  image,
  isStock,
  link,
  from,
  quantity,
}: CardProps) => {
  const { currentPrice, originalPrice, setIsModalOpen, hasOpenedCart, isModalOpen } = useCard({ rawCurrentPrice, rawOriginalPrice });
  return (
    <div className="inline-block relative w-full aspect-[4/3]">
      {/* main bg image of card */}
      <Image
        src="/card/card-bg.png"
        alt="card bg"
        fill
        className="w-full"
      ></Image>
      {/* card bg shape */}
      <div className="absolute top-3 right-3 lg:top-5 lg:right-5 bg-gray-300/50 w-[50%] aspect-square rounded-xl lg:rounded-[40px] rounded-tr-2xl lg:rounded-tr-3xl"></div>
      <Link
        href={`/categories/${categoryLink}`}
        className="absolute top-1 md:top-4 left-2 md:left-4 lg:left-5 text-gray-500 capitalize text-[9px] md:text-xs xl:text-sm hover:text-primary"
      >
        {nodeOf(category)}
      </Link>
      {badge ? (
        <span className="absolute top-4.5 md:top-8 lg:top-9 xl:top-10 left-2 md:left-4 lg:left-5 bg-primary text-white text-[8px] lg:text-xs px-2 py-[1px] lg:py-0.5 rounded ">
          {nodeOf(badge)}
        </span>
      ) : (
        nodeOf(badge)
      )}

      <CardBody
        from={from}
        link={link}
        badge={badge}
        category={category}
        image={image}
        name={name}
      />
      {/* card content */}
      <CardContent
        from={from}
        link={link}
        name={name}
        currentPrice={currentPrice}
        originalPrice={originalPrice}
        discountPercentage={discountPercentage}
        quantity={quantity}
        isStock={isStock}
        setIsModalOpen={setIsModalOpen}
      />
      {/* product rating */}
      <div className="absolute right-0 bottom-0 w-[30px] h-[30px] md:w-16  md:h-16 lg:w-12 lg:h-12  xl:w-15 xl:h-15 2xl:w-17 2xl:h-17  rounded-full bg-[#F3F3F7] text-[8px] md:text-base lg:text-sm xl:text-base flex justify-center items-center font-semibold text-gray-500">
        <FaStar className="text-primary mr-0.5 md:mr-1 lg:mr-0.5 xl:mr-1 text-[9px] md:text-lg lg:text-sm " />
        {nodeOf(rating)}
      </div>
      {hasOpenedCart && (
        <CartModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          name={name}
          currentPrice={currentPrice}
          image={image}
          slug={link}
        />
      )}
    </div>
  );
};

export default Card;
