import type { useCheckoutPayload } from "@/hooks/Checkout/useCheckoutPayload";
import type { useCheckoutState } from "@/hooks/Checkout/useCheckoutState";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export type UseCheckoutSubmitParams = Pick<ReturnType<typeof useCheckoutPayload>, "buildCheckoutPayload"> & {
  checkoutState: ReturnType<typeof useCheckoutState>;
  validateEmail: (email: string) => boolean;
  router: AppRouterInstance;
};
