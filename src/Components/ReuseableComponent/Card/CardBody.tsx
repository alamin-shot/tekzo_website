import Link from "next/link";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";

interface CardBodyProps {
  from: unknown;
  link: unknown;
  badge: unknown;
  category: unknown;
  image: unknown;
  name: unknown;
}

export default function CardBody({ from, link, badge, category, image, name }: CardBodyProps) {
  return (
    <Link
      href={from === "preOwned" ? `/used-device/${link}` : `/product/${link}`}
      className={`absolute ${badge || category ? "top-6  2xl:top-18" : "top-5 md:top-6 lg:top-8"} left-4 xl:left-5  w-[calc(100%-2rem)] lg:w-[calc(100%-2.5rem)]`}
    >
      <div className="flex justify-center items-center  ">
        <Image
          src={mediaSrc(image)}
          alt={str(name) ?? ""}
          className="w-[60%] h-auto"
          width={4000}
          height={3000}
          sizes="(max-width: 768px) 30vw, 15vw"
        ></Image>
      </div>
    </Link>
  );
}
