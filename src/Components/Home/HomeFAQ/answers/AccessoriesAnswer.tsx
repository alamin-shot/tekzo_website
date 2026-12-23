import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";

export default function AccessoriesAnswer() {
  return (
    <div className="space-y-3">
      <p>
        Your digital lifestyle doesn&#39;t stop at your smartphone or laptop—it thrives on the seamless ecosystem of accessories that power, protect, and amplify your daily routine. At{" "}
        <PreFetchLink href="/" className={blueLinkClass}>
          TEKZO
        </PreFetchLink>
        , we recognize that high-performance devices demand equally exceptional companion gear. That is why we curate a comprehensive, elite lineup of world-class chargers, power solutions,
        immersive audio gear, and smart wearables designed to keep you connected, energized, and ahead of the curve.
      </p>
      <p>
        From ultra-fast{" "}
        <PreFetchLink href="/categories/wall-charger" className={blueLinkClass}>
          GaN chargers
        </PreFetchLink>{" "}
        and high-capacity power banks (featuring trusted global names like{" "}
        <PreFetchLink href="/brands/anker" className={blueLinkClass}>
          Anker
        </PreFetchLink>{" "}
        and{" "}
        <PreFetchLink href="/brands/voltme" className={blueLinkClass}>
          Voltme
        </PreFetchLink>
        ) to crystal-clear wireless earbuds and advanced smartwatches, every accessory in our catalog is strictly verified for 100% authenticity. We bridge the gap between innovation and
        accessibility, ensuring you never have to settle for sub-par quality or unverified replicas. Elevate your everyday carry and complete your device ecosystem with accessories built to
        perform, protect, and last.
      </p>
    </div>
  );
}
