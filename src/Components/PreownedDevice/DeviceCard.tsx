"use client";

import Image from "next/image";
import type { DeviceCardProps } from "@/types/props/product";
import { nodeOf, str } from "@/lib/render";
import dynamic from "next/dynamic";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import { mediaSrc } from "@/helpers/media";
import { useDeviceCard } from "@/hooks/PreownedDevice/DeviceCard/useDeviceCard";
import Body from "@/Components/PreownedDevice/DeviceCard/Body";

// only mounts after a user opens it, and swiper only ships to routes that
// actually render this
const DeviceSidebar = dynamic(() => import("./DeviceSidebar"), {
  ssr: false,
});

export default function DeviceCard({ listing, from, className, isSold = false }: DeviceCardProps) {
  const deviceCard = useDeviceCard({ listing, from });
  const { lst, imageLoaded, imageRef, setImageLoaded, isSidebarOpen, setIsSidebarOpen } = deviceCard;

  return (
    <>
      <div
        // onClick={handleCardClick}
        className={`${className} ${from === "homePage" && "lg:rounded-4xl"} group flex flex-col overflow-hidden rounded-2xl border border-gray-100 shadow bg-white transition-all duration-300 hover:border-secondary/40 hover:shadow-[0_12px_32px_rgba(254,118,45,0.12)]`}
      >
        {/* stock:{listing?.is_stock ? "available" : "stock out"} */}
        {/* Image Section */}
        <PreFetchLink
          prefetch={false}
          href={`/used-device/product/${String(lst?.slug)}?preOwnedId=${String(lst?.id)}`}
          className="relative aspect-square shrink-0 overflow-hidden group" // Added group in case you want to trigger the hover scale
        >
          {!imageLoaded && (
            <div className="skeleton absolute inset-0 rounded-none" />
          )}
          <Image
            ref={imageRef}
            src={mediaSrc(lst?.product_image || "/placeholder.jpg")}
            alt={str(lst?.product_name || "Product image") ?? ""}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
            onLoad={() => setImageLoaded(true)}
            className={`object-cover transition-all duration-300 ease-in-out group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          />

          {isSold && (
            <span className="absolute top-2 left-2 z-10 rounded-lg bg-gray-900 px-2.5 py-1 text-xs font-semibold text-white">Sold</span>
          )}
          {nodeOf(lst?.is_box && (
            <div className="absolute bottom-0 left-0 z-10 rounded-tr-lg lg:rounded-tr-2xl bg-dark text-primary text-[7px] lg:text-[9px] 2xl:text-[10px] font-medium px-1.5 lg:px-2.5 py-0.5 lg:py-1 pr-2 lg:pr-4 tracking-wide uppercase">
              {lst?.is_box ? "Original Box Available" : ""}
            </div>
          ))}
        </PreFetchLink>
        {/* Body Section */}
        <Body deviceCard={deviceCard} listing={listing} from={from} isSold={isSold} />
      </div>

      {/* Device Sidebar — only mount when open to avoid stacking fixed layers per card */}
      {isSidebarOpen && (
        <DeviceSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          listing={listing}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      )}
    </>
  );
}
