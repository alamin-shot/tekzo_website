import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";

export default function LaptopEmiAnswer() {
  return (
    <div className="space-y-3">
      <p>
        Investing in a{" "}
        <PreFetchLink href="/categories/laptop" className={blueLinkClass}>
          high-performance laptop
        </PreFetchLink>{" "}
        or{" "}
        <PreFetchLink href="/categories/mac" className={blueLinkClass}>
          MacBook
        </PreFetchLink>{" "}
        is a major decision, and finding a reliable source should never be a gamble. At{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>
        , we ensure your upgrade path is entirely risk-free by offering 100% genuine, factory-fresh portable workstations and MacBooks sourced directly from authorized global channels.
      </p>
      <p>
        Whether you choose to experience our devices firsthand at our physical storefront or shop effortlessly through our digital platform,{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>{" "}
        anticipates and responds directly to evolving market demands. We meticulously curate the latest CPU architectures, high-refresh-rate displays, and specialized creator configurations so you
        always stay ahead of your workflow requirements. Acquire your dream machine without financial strain through our custom-tailored EMI plans and secure digital payment gateways.{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>{" "}
        is dedicated to addressing your unique productivity needs with precision, care, and absolute reliability from checkout to delivery and beyond.
      </p>
    </div>
  );
}
