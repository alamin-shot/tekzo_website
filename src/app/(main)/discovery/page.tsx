import Banner from "@/Components/ReuseableComponent/Banner";
import { getSeoPage } from "@/lib/api";
import { rec } from "@/lib/json";
import DiscoveryContent from "@/app/(main)/discovery/_components/DiscoveryContent";
export { generateMetadata } from "@/app/(main)/discovery/_components/page.metadata";

export default async function DiscoveryPage() {
  const seoData = rec(await getSeoPage("discovery"));

  return (
    <div className="">
      <Banner image={"/all-product-banner.webp"} title={"careers"} />
      <DiscoveryContent seoData={seoData} />
    </div>
  );
}
