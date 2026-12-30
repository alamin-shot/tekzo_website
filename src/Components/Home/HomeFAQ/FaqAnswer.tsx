import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/data/Home/HomeFAQ/homeFAQ.data";
import type { HomeFaqPart } from "@/types/props/home";

export default function FaqAnswer({ parts }: { parts: HomeFaqPart[] }) {
  return (
    <p>
      {parts.map((part) =>
        typeof part === "string" ? part : <PreFetchLink key={part.href} href={part.href} className={blueLinkClass}>{part.text}</PreFetchLink>,
      )}
    </p>
  );
}
