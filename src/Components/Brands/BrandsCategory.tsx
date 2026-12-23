import Image from "next/image";
import { fieldsOf, lengthOf, mapList, rec, sliceOf } from "@/lib/json";
import { idKey, nodeOf, str } from "@/lib/render";
import { mediaSrc } from "@/helpers/media";
import { getBrandsData } from "@/helpers/Brands/BrandsCategory/brandsCategory.helpers";
import BrandPanel from "@/Components/Brands/BrandsCategory/BrandPanel";
import BrandBody from "@/Components/Brands/BrandsCategory/BrandBody";

const BrandList = async () => {
  const { brands, seoData } = await getBrandsData();
  if (!lengthOf(brands)) {
    return (
      <div className="text-center col-span-full py-10 text-gray-500">
        No brands found.
      </div>
    );
  }

  // (`brands.length - 1` converts the length to a number, as Number() does)
  const leng = Number(lengthOf(brands)) - 1;
  const midPoint = Math.ceil(leng / 6);
  const firstHalf = sliceOf(brands, 0, midPoint);
  const secondHalf = sliceOf(brands, midPoint);
  const seo = rec(seoData);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 my-gap-y ">
      {mapList(firstHalf, (entry) => {
        // `brand.id` / `brand.name` threw for a null brand; fieldsOf keeps that.
        const brand = fieldsOf(entry);
        return (
        <BrandPanel key={idKey(entry)} brand={brand} />
        );
      })}
      {nodeOf(seo?.info_banner && (
        <div className="w-full h-30 lg:h-50 xl:h-60  overflow-hidden col-span-2 lg:col-span-3 xl:col-span-4">
          <Image
            src={mediaSrc(seo.info_banner)}
            alt={str(seo?.title || "Brand Banner") ?? ""}
            width={4000}
            height={3000}
            className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
          />
        </div>
      ))}
      {mapList(secondHalf, (entry) => {
        const brand = fieldsOf(entry);
        return (
        <BrandBody key={idKey(entry)} brand={brand} />
        );
      })}
    </div>
  );
};

export default BrandList;
