import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ADDED_MS } from "@/data/Showcase/showcase.data";
import { buyableVariants } from "@/helpers/Showcase/variants.helpers";
import { apiErrorMessage } from "@/lib/http/apiErrorMessage";
import { addVariantToCart } from "@/services/customer/addToCart.service";
import { getProductDetails } from "@/services/storefront/productDetails.service";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { CartLine } from "@/types/cartLine";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

export type BuyStep = "idle" | "busy" | "added" | "checkout";

/**
 * "Buy now": puts the product in the cart, then the same button leads to the
 * checkout. With several variants to choose from it opens the quick view, which
 * passes the chosen one as `line`.
 */
export function useBuyNow(product: ShowcaseProduct, line?: Pick<CartLine, "product" | "variant">) {
  const router = useRouter();
  const [step, setStep] = useState<BuyStep>("idle");

  useEffect(() => {
    if (step !== "added") return;
    const timer = setTimeout(() => setStep("checkout"), ADDED_MS);
    return () => clearTimeout(timer);
  }, [step]);

  const chosen = async () => {
    if (line) return line;
    const details = await getProductDetails(product.slug);
    const variants = buyableVariants(details);
    if (variants.length > 1) {
      useShowcaseStore.getState().openQuickView(product);
      return null;
    }
    if (!variants.length) throw new Error("This product has just sold out.");
    return { product: details, variant: variants[0] };
  };

  const buy = async () => {
    if (step === "busy" || step === "added") return;
    if (step === "checkout") return router.push("/checkout");
    const { say } = useShowcaseStore.getState();
    setStep("busy");
    try {
      const pick = await chosen();
      if (pick) {
        await addVariantToCart({ ...pick, quantity: 1 });
        say(`${product.name} is in your cart.`, { next: "checkout" });
      }
      setStep(pick ? "added" : "idle");
    } catch (error) {
      console.error("Buy now error:", error);
      say(apiErrorMessage(error, "We couldn't add this to your cart. Please try again."), { tone: "error" });
      setStep("idle");
    }
  };

  return { step, buy };
}
