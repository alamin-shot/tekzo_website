import BusinessRegisterFormHeader from "@/Components/Partners/BusinessRegisterFormHeader";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PartnerRegisterForm from "@/Components/Partners/PartnerRegisterForm";

const BecomeADealer = () => {
  const title = "Dealer";

  return (
    <div>
      <Banner h1="Become a TEKZO Dealer" image={"/all-product-banner.webp"} title={"Become a B2B Partner"}></Banner>
      <div className="container">
        <Breadcrumbs></Breadcrumbs>
        <BusinessRegisterFormHeader title={title}></BusinessRegisterFormHeader>
        <PartnerRegisterForm title={title}></PartnerRegisterForm>
      </div>
    </div>
  );
};

export default BecomeADealer;
