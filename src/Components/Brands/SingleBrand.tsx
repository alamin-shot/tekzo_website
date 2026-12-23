import dynamic from "next/dynamic";
import Breadcrumbs from "../ReuseableComponent/Breadcrumbs";
import Image from "next/image";
import Link from "next/link";
import type { BrandProductsProps } from "@/types/props/brand";
import AppleOfficialStoreHeader from "@/Components/Brands/SingleBrand/AppleOfficialStoreHeader";

// swiper only ships to routes that actually render a slider
const BrandProducts = dynamic(() => import("./BrandProducts"));

const SingleBrand = ({ products }: BrandProductsProps) => {
  const categories = [
    "All Products",
    "USB Cable",
    "Wall Charger",
    "Earbuds",
    "Stylus Pen",
    "Earphone",
    "Mac",
    "iPad",
    "iPhone",
  ];
  return (
    <div>
      <div className="flex flex-col lg:flex-row justify-between">
        <Breadcrumbs></Breadcrumbs>
        <div className="hidden  lg:flex gap-2 pb-7 lg:pt-7">
          <Link href={"/"} className="inline-block">
            <Image
              src="/play-store.png" // Replace with your logo in /public
              alt="play store logo"
              width={4000}
              height={3000}
              className="object-contain  w-25 h-auto"
            />
          </Link>
          <Link href={"/"} className="inline-block">
            <Image
              src="/app-store.png" // Replace with your logo in /public
              alt="app store logo"
              width={4000}
              height={3000}
              className="object-contain  w-25 h-auto"
            />
          </Link>
        </div>
      </div>
      <AppleOfficialStoreHeader categories={categories} />
      <BrandProducts products={products}></BrandProducts>
    </div>
  );
};

export default SingleBrand;
