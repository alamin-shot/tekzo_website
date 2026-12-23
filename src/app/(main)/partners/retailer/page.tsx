import BusinessRegisterFormHeader from "@/Components/Partners/BusinessRegisterFormHeader";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PartnerRegisterForm from "@/Components/Partners/PartnerRegisterForm";

const Retailer = () => {
  const title = "Retailer";

  return (
    <div>
      <Banner h1="Become a TEKZO Retailer" image={"/all-product-banner.webp"} title={"Become a Retailer"}></Banner>
      <main className="container">
        <Breadcrumbs></Breadcrumbs>
        <BusinessRegisterFormHeader title={title}></BusinessRegisterFormHeader>
        <PartnerRegisterForm title={title}></PartnerRegisterForm>
      </main>
    </div>
  );
};

export default Retailer;
