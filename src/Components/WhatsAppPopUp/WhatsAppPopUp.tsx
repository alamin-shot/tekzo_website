"use client";
import Image from "next/image";
import type { CompanySettingProps } from "@/types/props/layout";
import FloatingCart from "@/Components/FloatingCart/FloatingCart";
import { useWhatsAppPopUp } from "@/Components/WhatsAppPopUp/WhatsAppPopUp/hooks/useWhatsAppPopUp";

const WhatsAppPopUp = ({ companySetting }: CompanySettingProps) => {
  const { whatsappUrl } = useWhatsAppPopUp({ companySetting });

  return (
    <div className="fixed bottom-20 right-6 lg:bottom-6 lg:right-6 z-500 flex flex-col items-end gap-3">
      {/* Floating cart: appears above WhatsApp once the cart has items */}
      <FloatingCart />

      {/* WhatsApp Button with Dheu (Ripple) Effect */}
      <div className="relative flex items-center justify-center">
        {/* Dheu / Ripple Effect Layer */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366]/40 opacity-75 animate-ping"></span>

        {/* Main Icon Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-12 md:w-16 h-12 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95 group z-10"
        >
          <Image src="/whatsapp-svgrepo-com.svg" alt="WhatsApp Support" width={34} height={34} className="group-hover:rotate-12 transition-transform" />
        </a>
      </div>
    </div>
  );
};

export default WhatsAppPopUp;
