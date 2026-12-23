import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";

export default function HomeAppliancesAnswer() {
  return (
    <p>
      the appliances that simplify your daily routine and transform your home into a smart, efficient sanctuary. At{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>
      , we bring our signature commitment of 100% authenticity and reliability to your household, offering a curated selection of{" "}
      <PreFetchLink href="/categories" className={blueLinkClass}>
        Bangladesh&#39;s most sought-after home appliances
      </PreFetchLink>{" "}
      designed to elevate your lifestyle. Revolutionize your kitchen with our{" "}
      <PreFetchLink href="/categories/air-fryer" className={blueLinkClass}>
        best-selling air fryers
      </PreFetchLink>{" "}
      that deliver healthy, <span className="font-bold">oil-free meals</span> effortlessly, and keep your wardrobe sharp using our powerful, fast-heating{" "}
      <PreFetchLink href="/categories/steamer-iron" className={blueLinkClass}>
        handheld irons
      </PreFetchLink>{" "}
      and garment steamers. Beat the warm weather with our premium{" "}
      <PreFetchLink href="/categories/desk-fan" className={blueLinkClass}>
        portable desk fans
      </PreFetchLink>{" "}
      engineered for whisper-quiet airflow, and streamline your household chores with high-efficiency{" "}
      <PreFetchLink href="/categories/washing-machine" className={blueLinkClass}>
        washing machines
      </PreFetchLink>{" "}
      offering smart fabric care and powerful cleaning cycles. When you choose{" "}
      <PreFetchLink href="/categories" className={blueLinkClass}>
        home appliances
      </PreFetchLink>{" "}
      from{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>
      , you are investing in absolute peace of mind with <span className="font-bold">100% genuine</span> ring effortless innovation and modern comfort homes with{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>
      —where smart living meets trusted quality.
    </p>
  );
}
