import type { useCheckoutPayload } from "@/Components/Checkout/hooks/useCheckoutPayload";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export type UseCheckoutSubmitParams = Pick<ReturnType<typeof useCheckoutPayload>, "buildCheckoutPayload"> & {
  checkoutState: ReturnType<typeof useCheckoutState>;
  validateEmail: (email: string) => boolean;
  router: AppRouterInstance;
};
