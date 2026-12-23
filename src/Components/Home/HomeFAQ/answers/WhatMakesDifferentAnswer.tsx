import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";

export default function WhatMakesDifferentAnswer() {
  return (
    <p>
      Technology moves fast, but true trust is built to last.{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>{" "}
      is more than just a{" "}
      <PreFetchLink href="/shop" className={blueLinkClass}>
        retail destination or Online Shop
      </PreFetchLink>
      —it is your definitive tech partner in Bangladesh, engineered to eliminate every doubt, risk, and compromise from your digital journey. When you choose us, you aren&#39;t just buying a
      device; you are investing in absolute authenticity, unbeatable market pricing, and a retail experience that puts your peace of mind above all else. Stop settling for uncertainty, inflated
      costs, or gray-market imitations. Step into confidence, elevate your daily performance, and experience the ultimate standard of retail excellence with{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>{" "}
      today.
    </p>
  );
}
