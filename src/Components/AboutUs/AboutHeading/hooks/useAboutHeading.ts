import { useState } from "react";
import { PILL_COMPONENTS } from "@/Components/AboutUs/AboutHeading/aboutHeading.data";

export function useAboutHeading() {
  const [activePill, setActivePill] = useState("About Us");
  const pillKeys = Object.keys(PILL_COMPONENTS);
  const ActiveComponent = PILL_COMPONENTS[activePill];

  return { pillKeys, setActivePill, activePill, ActiveComponent };
}
