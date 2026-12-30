import Image from "next/image";
import { whatsappLink } from "@/helpers/whatsappLink";

/** For sold out pages: opens WhatsApp with the question already written. */
export default function NotifyOnWhatsApp({ companySetting, productName }: { companySetting: unknown; productName: string }) {
  const href = whatsappLink(companySetting, `Hi TEKZO, please tell me when ${productName} is back in stock.`);
  if (!href || !productName) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-12 w-full max-w-md items-center justify-center gap-2 rounded-[20px] border-2 border-green-600 bg-white px-5 py-2.5 font-semibold text-green-800 transition-colors hover:bg-green-50"
    >
      <Image src="/product-details/whatsapp.svg" alt="" width={24} height={24} className="size-6" />
      Notify me on WhatsApp
    </a>
  );
}
