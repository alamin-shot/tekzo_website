import Image from "next/image";
import Link from "next/link";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import type { SectionHeadingProps } from "@/types/props/catalog";
import { requireString } from "@/lib/json";
import { MEDIA_URL_PREFIXES } from "@/data/imageHosts.data";
import { nodeOf, str } from "@/lib/render";
import { mediaSrc } from "@/helpers/media";

const SectionHeading = ({ logo, link, title, banner, plain = false }: SectionHeadingProps) => {
  // `banner.includes(…)` on a truthy non-string threw before; kept.
  const backgroundImage =
    banner && (requireString(banner).includes("cloudfront.net") || MEDIA_URL_PREFIXES.some((prefix) => requireString(banner).includes(prefix)))
      ? requireString(banner)
      : "/all-product-banner.webp";

  return (
    <div
      className="relative isolate overflow-hidden flex justify-between items-center h-20 lg:h-24 rounded-2xl lg:rounded-3xl px-4 -mb-1"
    >
      {/* A lazy <Image>, not a CSS background: /categories has 100+ of these, and
          CSS backgrounds load in full size all at once. The grey keeps the white text
          readable until the picture is there. */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gray-500" />
      {plain ? null : <Image src={backgroundImage} alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" className="-z-10 object-cover" />}
      <div className="flex gap-3 lg:gap-5 items-center">
        {plain ? <span aria-hidden className="w-10 h-10 lg:w-12 lg:h-12" /> : <Image
          src={mediaSrc(logo)}
          alt={str(title ?? "Heading logo") ?? ""}
          height={300}
          width={300}
          className="w-10 h-10 lg:w-12 lg:h-12 text-xl lg:text-3xl bg-dark text-white p-2 rounded-xl object-contain"
        ></Image>}{" "}
        <h2 className="text-xl lg:text-3xl font-medium text-white text-shadow-2xs text-shadow-gray-500">
          {nodeOf(title)}
        </h2>
      </div>
      <div className="gradient rounded-full p-[1] md:p-0.5 group">
        <Link
          prefetch={false}
          href={`${link}`}
          className="text-sm rounded-full py-1 md:py-2 px-2 md:px-4 bg-white flex gap-2 items-center group-hover:text-secondary duration-200"
        >
          See All{" "}
          <MdOutlineKeyboardArrowRight className="bg-black text-white text-lg rounded-full group-hover:bg-secondary duration-200" />
        </Link>
      </div>
    </div>
  );
};

export default SectionHeading;
