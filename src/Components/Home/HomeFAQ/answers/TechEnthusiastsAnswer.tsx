import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";

export default function TechEnthusiastsAnswer() {
  return (
    <p>
      Discover why tech enthusiasts rely on{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>{" "}
      for their mobile upgrades. Located at Jamuna Future Park, Dhaka, <span className="font-bold">we invite you to explore</span> our expansive collection of smartphones and specialized gaming
      devices completely risk-free. Every single product in our inventory is 100% genuine, factory-fresh, and sourced directly from authorized channels—completely eliminating gray-market doubts.
      Enjoy complete peace of mind with official warranties, secure nationwide delivery, parcel inspections, and flexible payment options. Stop compromising on quality and collect your next
      powerhouse device from{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>{" "}
      today, where absolute authenticity meets ultimate performance.
    </p>
  );
}
