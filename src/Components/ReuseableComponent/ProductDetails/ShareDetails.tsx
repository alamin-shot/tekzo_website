"use client";
import Image from "next/image";
import Link from "next/link";
import type { ShareDetailsProps } from "@/types/props/product";
import { useShareDetails } from "@/Components/ReuseableComponent/ProductDetails/ShareDetails/hooks/useShareDetails";

const ShareDetails = ({ selectedVariant, quantity = 1, supportPhone }: ShareDetailsProps) => {
  const { whatsappUrl, btnBase, iconStyle, imgClass, messengerUrl, handleShare } = useShareDetails({ supportPhone, selectedVariant, quantity });

  return (
    <div className="grid grid-cols-3 gap-2 lg:gap-2.5 xl:gap-3 2xl:gap-3">
      {/* WhatsApp */}
      <Link
        prefetch={false}
        href={whatsappUrl}
        target="_blank"
        className={`${btnBase} bg-gradient-to-br from-[#25D366] to-[#139049]`}
      >
        <div className={iconStyle}>
          <Image
            src="/product-details/whatsapp.svg"
            alt="Whatsapp"
            width={32}
            height={32}
            className={imgClass}
            priority
            fetchPriority="high"
          />
        </div>
        Whatsapp
      </Link>

      {/* Facebook Messenger */}
      <Link
        prefetch={false}
        href={messengerUrl}
        target="_blank"
        className={`${btnBase} bg-gradient-to-br from-[#00a2ff] to-[#005ce5]`}
      >
        <div className={iconStyle}>
          <Image
            src="/product-details/messenger.svg"
            alt="Messenger"
            width={32}
            height={32}
            className={`${imgClass} brightness-0 invert`}
            priority
            fetchPriority="high"
          />
        </div>
        Messenger
      </Link>

      {/* Share */}
      <div
        onClick={handleShare}
        className={`${btnBase} bg-gradient-to-br from-[#5d697a] to-[#32445c]`}
      >
        <div className={iconStyle}>
          <Image
            src="/product-details/share.svg"
            alt="Share"
            width={32}
            height={32}
            className={imgClass}
          />
        </div>
        Share
      </div>
    </div>
  );
};

export default ShareDetails;
