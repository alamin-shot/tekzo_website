import Banner from "@/Components/ReuseableComponent/Banner";
import { getSeoPage } from "@/services/api";
import { rec } from "@/lib/json";
import DiscoveryContent from "@/Components/Discovery/DiscoveryContent";
export { generateMetadata } from "@/services/metadata/discovery.metadata";

export default async function DiscoveryPage() {
  const seoData = rec(await getSeoPage("discovery"));

  return (
    <div className="">
      <Banner image={"/all-product-banner.webp"} title={"careers"} />
      <DiscoveryContent seoData={seoData} />
    </div>
  );
}
