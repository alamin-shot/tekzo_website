import { notFound } from "next/navigation";
import { formatHtml } from "@/helpers/formatHtml";
import { GrLocation } from "react-icons/gr";
import Banner from "@/Components/ReuseableComponent/Banner";
import BreadcrumbJsonLd from "@/Components/SEO/BreadcrumbJsonLd";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import { getOutlets } from "@/services/api";
import type { ParamsOnlyProps } from "@/types/route";
import { fieldsOf, lengthStrict, mapList } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { formatOutletTime } from "@/helpers/outletFormat";
import { getOutlet } from "@/services/api/outletDetail";
import OutletDetailList from "@/Components/Outlets/OutletDetail/OutletDetailList";
import InfoCardsSection from "@/Components/Outlets/OutletDetail/InfoCardsSection";
export { generateMetadata } from "@/services/metadata/outlet.metadata";

// Without this, Next has no way to know which outlet slugs exist at build
// time, so the route falls back to fully on-demand rendering even though
// the underlying fetch below is already cached (revalidate: 3600) — this
// lets it be prerendered (SSG) instead, matching brands/[slug].
export async function generateStaticParams() {
  const { outlets } = await getOutlets();
  return mapList(outlets, (outlet) => ({ id: fieldsOf(outlet).slug }));
}

export default async function OutletDetailPage({ params }: ParamsOnlyProps) {
  const { id } = await params;
  const data = await getOutlet(id);

  if (!data) return notFound();
  // `outlet.x` on a truthy payload (a primitive has no fields, as before)
  const outlet = fieldsOf(data);

  const hours = `${formatOutletTime(outlet.opens)} – ${formatOutletTime(outlet.closes)}`;
  const mainImage = outlet.image;
  const galleryImages = outlet.images ?? [];

  return (
    <main className="overflow-x-hidden">
      <BreadcrumbJsonLd items={[{ name: "Outlets", path: "/outlets" }, { name: outlet.name, path: `/outlets/${id}` }]} />
      <Banner image={"/loginPage/contact-about-bg.webp"} title={outlet.name} />

      <GrLocation className="fixed top-10 -right-20 lg:-top-[100px] lg:-right-[200px] text-[400px] lg:text-[1000px] -z-10 text-gray-100 opacity-50" />

      <div className="container pt-12 lg:pt-16">
        <Breadcrumbs />

        {/* Header */}
        <header className="mb-8 lg:mb-16 mt-6 lg:mt-8">
          <div className="mb-8 lg:mb-16">
            <h1 className="text-xl lg:text-5xl xl:text-6xl font-[1000] tracking-tight leading-[0.85] text-[#1D1D1F]">
              {nodeOf(outlet.name)}
              <span className="text-orange-700">.</span>
            </h1>
          </div>
        </header>

        {/* Info Cards */}
        <InfoCardsSection outlet={outlet} hours={hours} />

        {/* Gallery */}
        {nodeOf((mainImage || Number(lengthStrict(galleryImages)) > 0) && (
          <OutletDetailList
            mainImage={mainImage}
            outlet={outlet}
            galleryImages={galleryImages}
          />
        ))}
        {/* desc */}
        {nodeOf(outlet.description && (
          <div
            className="max-w-4xl text-base xl:text-xl text-gray-500 leading-relaxed font-medium tracking-tight prose prose-sm rendered-html"
            dangerouslySetInnerHTML={{ __html: formatHtml(outlet.description) }}
          />
        ))}
        {/* Map */}
        {nodeOf(outlet.google_map_url && (
          <div className="mb-16 h-auto md:h-[650px] w-full rounded-3xl lg:rounded-[40px] overflow-hidden">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(String(outlet.address))}&output=embed`}
              className="w-full h-[400px] md:h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
