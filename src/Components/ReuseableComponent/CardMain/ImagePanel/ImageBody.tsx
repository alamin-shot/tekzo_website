import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import type { RefObject, Dispatch, SetStateAction } from "react";

interface ImageBodyProps {
  imageLoaded: boolean;
  productHref: string;
  from: unknown;
  imageRef: RefObject<HTMLImageElement | null>;
  image: unknown;
  name: unknown;
  setImageLoaded: Dispatch<SetStateAction<boolean>>;
}

export default function ImageBody({
  imageLoaded,
  productHref,
  from,
  imageRef,
  image,
  name,
  setImageLoaded,
}: ImageBodyProps) {
  return (
    <div className="relative w-full aspect-square overflow-hidden flex items-center">
      {!imageLoaded && <div className="skeleton absolute inset-0 rounded-none" />}
      <PreFetchLink prefetch={false} href={productHref} className={`relative w-full flex items-center justify-center ${from === "preOwned" ? "" : "p-4 pb-9 lg:p-6 lg:pb-14"}`}>
        <Image
          ref={imageRef}
          src={mediaSrc(image)}
          alt={str(name) ?? ""}
          width={800}
          height={600}
          priority={false}
          quality={90}
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
          onLoad={() => setImageLoaded(true)}
          className={`${from === "preOwned" ? "w-full" : "w-[88%] xl:w-[74%]"} h-auto object-contain transition-[scale,opacity] duration-300 ease-in-out group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
        />
      </PreFetchLink>
    </div>
  );
}
