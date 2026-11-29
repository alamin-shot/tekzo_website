import dynamic from "next/dynamic";
import Title from "@/Components/ReuseableComponent/Title";
import TitleHeading from "@/Components/ReuseableComponent/TitleHeading";
import Section from "@/Components/ReuseableComponent/Section";
import { getHomePreOwnedProducts } from "@/lib/api";
import SeeAllLink from "@/Components/ReuseableComponent/SeeAllLink";

// swiper only ships to routes that actually render a slider
const UsedDeviceSectionHomePage = dynamic(
  () => import("./UsedDeviceSectionHomePageLazy"),
);

export default async function UsedDeviceHomePage() {
  const preOwnedProducts = await getHomePreOwnedProducts();

  return (
    <div>
      <Section>
        <TitleHeading>
          <Title>Certified Used Devices</Title>

          <SeeAllLink href="/used-device" />
        </TitleHeading>
        <UsedDeviceSectionHomePage products={preOwnedProducts} />
      </Section>
    </div>
  );
}
