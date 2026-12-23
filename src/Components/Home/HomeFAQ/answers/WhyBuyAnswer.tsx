import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";

export default function WhyBuyAnswer() {
  return (
    <p>
      When it comes to investing in your next smartphone, high-performance{" "}
      <PreFetchLink href="/categories/laptop" className={blueLinkClass}>
        Laptop
      </PreFetchLink>
      ,{" "}
      <PreFetchLink href="/categories/smart-watches" className={blueLinkClass}>
        Smart Gadget
      </PreFetchLink>
      , or{" "}
      <PreFetchLink href="/categories" className={blueLinkClass}>
        Essential Home Appliance
      </PreFetchLink>
      , settling for uncertainty is never an option. At{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>
      , located right at Jamuna Future Park in Dhaka, we eliminate the risks of the gray market by bringing you a 100% genuine, factory-fresh inventory sourced directly from authorized global
      channels. Every device in our catalog—from flagship mobile releases to daily productivity tools—undergoes rigorous verification to guarantee absolute authenticity, complete with official
      warranties. <span className="font-bold">Smart shoppers choose</span>{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>{" "}
      not just for our premium product selection, but for an uncompromising retail experience that includes <span className="font-bold">secure nationwide delivery</span>,{" "}
      <span className="font-bold">parcel inspections</span>, <span className="font-bold">flexible EMI</span> options, and dedicated <span className="font-bold">round-the-clock support</span>. Stop
      compromising on quality and invest in technology you can truly trust—experience the{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>{" "}
      advantage today.
    </p>
  );
}
