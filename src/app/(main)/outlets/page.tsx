import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import { GrLocation } from "react-icons/gr";
import { getOutlets } from "@/lib/api";
import { buildMetadata } from "@/utils/buildMetadata";
import { fieldsOf, lengthStrict, mapList, rec } from "@/lib/json";
import { idKey } from "@/lib/render";
import ClosedShowDetails from "@/app/(main)/outlets/_components/ClosedShowDetails";

export async function generateMetadata() {
  const { seoData } = await getOutlets();
  return buildMetadata(seoData, "outlets", "/all-product-banner.webp");
}

export default async function OutletsPage() {
  const { outlets, seoData: seo } = await getOutlets();
  const seoData = rec(seo);

  return (
    <div className="">
      <Banner
        image={seoData?.banner ?? "/loginPage/contact-about-bg.webp"}
        title={seoData?.title ?? "Our Stores"}
      />

      <main className="container">
        <GrLocation className="fixed top-10 -right-20 lg:-top-[100px] lg:-right-[200px] text-[400px] lg:text-[1000px] -z-10 text-gray-100 opacity-50" />
        <Breadcrumbs />

        {/* Hero Section */}
        <section className=" dp">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Our <span className="text-zinc-400">Stores.</span>
          </h1>
          <div className="h-1 w-20 bg-primary mb-8 rounded-full" />
          <p className="text-xl text-zinc-500 max-w-2xl font-medium leading-relaxed">
            Find an authorized location to explore the latest products or get
            professional service.
          </p>
        </section>

        {/* Outlets Grid */}
        {lengthStrict(outlets) === 0 ? (
          <p className="text-center text-zinc-400 py-20 text-lg">
            No outlets found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-gap my-mt">
            {mapList(outlets, (entry) => {
              // `outlet.id` etc. threw for a null outlet; fieldsOf keeps that.
              const outlet = fieldsOf(entry);
              return (
              <ClosedShowDetails key={idKey(entry)} outlet={outlet} />
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
