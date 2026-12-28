import { useState } from "react";
import { addStockAlert } from "@/services/customer/stockAlerts.service";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

export function useStockAlert({ slug, name }: ShowcaseProduct) {
  const isOn = useShowcaseStore((s) => s.alerts.includes(slug));
  const [isBusy, setIsBusy] = useState(false);

  const notify = async () => {
    if (isOn || isBusy) return;
    const { say, setAlerts } = useShowcaseStore.getState();
    setIsBusy(true);
    try {
      setAlerts(await addStockAlert(slug));
      say(`Demo: an alert for ${name} is kept in this browser only.`);
    } catch (error) {
      console.error("Stock alert error:", error);
      say("We couldn't save this alert. Please try again.", { tone: "error" });
    } finally {
      setIsBusy(false);
    }
  };

  return { isOn, isBusy, notify };
}
