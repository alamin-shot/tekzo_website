import dynamic from "next/dynamic";
import { getHomeNewArrivalProducts } from "@/lib/api";
import TitleHeading from "@/Components/ReuseableComponent/TitleHeading";
import Title from "@/Components/ReuseableComponent/Title";
import SeeAllLink from "@/Components/ReuseableComponent/SeeAllLink";

const NewArrivalSliders = dynamic(() => import("./NewArrivalSliders"));

const NewArrival = async () => {
  const products = await getHomeNewArrivalProducts();

  if (!products?.length) {
    return null;
  }

  return (
    <div className="">
      <TitleHeading>
        <Title>New Arrival</Title>

        <SeeAllLink href="/new-arrival-products" />
      </TitleHeading>

      <div>
        <NewArrivalSliders products={products} />
      </div>
    </div>
  );
};

export default NewArrival;
