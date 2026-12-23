import BusinessRegisterFormHeader from "@/Components/Partners/BusinessRegisterFormHeader";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PartnerRegisterForm from "@/Components/Partners/PartnerRegisterForm";

const B2bregister = () => {
  const title = "B2B partnership";

  return (
    <div>
      <Banner h1="Become a TEKZO B2B Partner" image={"/all-product-banner.webp"} title={"Become a B2B Partner"}></Banner>
      <main className="container">
        <Breadcrumbs></Breadcrumbs>
        <BusinessRegisterFormHeader title={title}></BusinessRegisterFormHeader>
        <PartnerRegisterForm title={title}></PartnerRegisterForm>
      </main>
    </div>
  );
};

export default B2bregister;
