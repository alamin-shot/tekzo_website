import { getHomeFlashSale } from "@/services/api/offers/homeFlashSale";
import ProductListJsonLd from "./ProductListJsonLd";

// Homepage content schema: CollectionPage -> ItemList -> Product for the
// flash-sale products rendered on it. The same list as the slider, because the
// schema may only name products that are visible (a schema.org/Google rule).
const HomeJsonLd = async () => {
  const { items } = await getHomeFlashSale();

  return (
    <ProductListJsonLd
      products={items.map((item) => item.product)}
      path="/"
      name="TEKZO – Trusted Smartphone, Gadget & Electronics Store in Bangladesh"
      listName="Flash Sale"
    />
  );
};

export default HomeJsonLd;
