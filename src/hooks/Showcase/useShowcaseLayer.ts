import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { readStockAlerts } from "@/services/customer/stockAlerts.service";
import { useShowcaseStore } from "@/stores/showcase.store";

export function useShowcaseLayer() {
  const pathname = usePathname();
  const dialog = useShowcaseStore((s) => s.dialog);
  const closeDialog = useShowcaseStore((s) => s.closeDialog);

  useEffect(() => useShowcaseStore.getState().setAlerts(readStockAlerts()), []);
  // Leaving the page with a dialog or message open must not bring it back later
  useEffect(() => () => useShowcaseStore.setState({ dialog: null, notice: null }), [pathname]);

  return { dialog, closeDialog };
}
