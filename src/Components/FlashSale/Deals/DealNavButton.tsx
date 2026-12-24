import Image from "next/image";
import type { MouseEvent } from "react";

type DealNavButtonProps = {
  id: string;
  title: string;
  /** Time left, or the product count. */
  note: string;
  banner?: string | null;
  active: boolean;
  onGo: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
};

export default function DealNavButton({ id, title, note, banner, active, onGo }: DealNavButtonProps) {
  return (
    <a
      href={`#${id}`}
      onClick={(event) => onGo(event, id)}
      aria-current={active ? "true" : undefined}
      className={`flex max-w-60 shrink-0 items-center gap-2.5 rounded-2xl border-[1.5px] py-1.5 transition-colors lg:max-w-80 ${banner ? "pl-1.5 pr-4" : "px-4"} ${active ? "border-[#03281f] bg-[#03281f] text-white" : "border-[#dfe7e6] bg-white text-gray-900 hover:border-[#0e7a80]"}`}
    >
      {banner ? <Image src={banner} alt="" width={160} height={43} className="h-10 w-13 shrink-0 rounded-xl object-cover lg:w-[74px]" /> : null}
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold leading-snug">{title}</span>
        <span className={`block whitespace-nowrap text-xs tabular-nums leading-snug ${active ? "text-white/80" : "text-gray-500"}`}>{note}</span>
      </span>
    </a>
  );
}
