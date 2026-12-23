"use client";

import dynamic from "next/dynamic";
import { useClientNotFoundContent } from "@/Components/ErrorFallback/ClientNotFoundContent/hooks/useClientNotFoundContent";

// lottie-react (and its lottie-web runtime) only ships when this page is
// actually visited, instead of getting hoisted into the shared/common
// chunk that loads on every route.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function ClientNotFoundContent() {
  const { animationData } = useClientNotFoundContent();

  return (
    <div className="flex flex-col items-center">
      {/* Lottie Animation Container */}
      <div className="w-full max-w-125">{animationData ? <Lottie animationData={animationData} loop={true} autoplay={true} /> : null}</div>
    </div>
  );
}
