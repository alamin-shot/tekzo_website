import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";
import { OfficialLink } from "@/Components/Home/HomeFAQ/OfficialLink";

export default function CompetitivePricesAnswer() {
  return (
    <div className="space-y-3">
      <p>
        When it comes to investing in high-performance technology like Apple MacBooks, flagship iPhones, Samsung Galaxy powerhouses, and cutting-edge gear, smart shoppers know that price
        matters—but trust matters more. At{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>
        , we redefine the retail standard by bridging the gap between top-tier global innovation and unbeatable value in the Bangladesh market.
      </p>
      <p>
        We believe that upgrading to world-class tech should never mean breaking the bank or compromising on authenticity. That is why{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>{" "}
        is committed to delivering the most competitive, market-leading pricing across our entire catalog of premium smartphones, laptops, and gadgets, completely cutting out unnecessary middlemen
        and gray-market risks.
      </p>
      <p>
        When it&#39;s{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>
        , you are investing in a seamless, risk-free retail experience built on clear pillars of value and reliability:
      </p>
      <ul className="list-disc list-inside space-y-2 pl-1">
        <li className="leading-relaxed">
          <span className="font-bold">Unbeatable Market Pricing:</span> Enjoy the lowest competitive prices in Bangladesh on genuine{" "}
          <PreFetchLink href="/brands/apple" className={blueLinkClass}>
            Apple
          </PreFetchLink>
          ,{" "}
          <PreFetchLink href="/brands/samsung" className={blueLinkClass}>
            Samsung
          </PreFetchLink>
          , and elite tech ecosystems, ensuring maximum value for your hard-earned money.
        </li>
        <li className="leading-relaxed">
          <span className="font-bold">Factory-Fresh Authenticity:</span> Every device is sourced directly through authorized channels and comes with official manufacturer warranties—zero
          replicas, uncertainty. Manufacturer warranty terms are published on the{" "}
          <OfficialLink href="https://www.apple.com">Apple</OfficialLink>,{" "}
          <OfficialLink href="https://www.samsung.com">Samsung</OfficialLink> and{" "}
          <OfficialLink href="https://www.anker.com">Anker</OfficialLink> official websites.
        </li>
        <li className="leading-relaxed">
          <span className="font-bold">Seamless Shopping Experience:</span> Access our collection effortlessly through our secure online platform or visit our physical retail presence to experience
          your next device firsthand with expert consultation.
        </li>
        <li className="leading-relaxed">
          <span className="font-bold">Complete After-Sales Protection:</span> Shop with total peace of mind backed by secure nationwide delivery, parcel inspections, flexible EMI options, and
          around-the-clock customer support.
        </li>
      </ul>
      <p>
        Stop settling for inflated prices or unverified sellers.{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>
        —where elite performance, lowest-market pricing, and absolute authenticity converge to elevate your digital lifestyle.
      </p>
    </div>
  );
}
