import type { OfficialLinkProps } from "@/types/props/home";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";

// Outbound citation to a manufacturer's official site (named source).
export const OfficialLink = ({ href, children }: OfficialLinkProps) => (
  <a href={href} target="_blank" rel="noopener" className={blueLinkClass}>
    {children}
  </a>
);
