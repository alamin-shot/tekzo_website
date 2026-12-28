import type { ArrivalPage } from "@/types/components/NewArrival/arrivalPage.types";

export interface TekzoNewArrivalSectionProps {
  arrivals: ArrivalPage;
  /** The address of a page of this list, with the visit's own filters. */
  hrefOf: (page: number) => string;
}
