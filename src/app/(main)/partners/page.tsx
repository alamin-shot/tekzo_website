import PartnerCard from "@/Components/Partners/PartnerCard";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";

const Partners = () => {
  return (
    <div className="">
      <Banner h1="Partner with TEKZO" image={"/all-product-banner.webp"} title={"partners"}></Banner>
      <main className="container">
        <Breadcrumbs></Breadcrumbs>
        <PartnerCard></PartnerCard>
      </main>
    </div>
  );
};

export default Partners;
