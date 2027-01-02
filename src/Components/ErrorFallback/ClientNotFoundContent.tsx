"use client";

import dynamic from "next/dynamic";
import { useClientNotFoundContent } from "@/hooks/ErrorFallback/ClientNotFoundContent/useClientNotFoundContent";

// lottie-react (and its lottie-web runtime) only ships when this page is
// actually visited, instead of getting hoisted into the shared/common
// chunk that loads on every route.
const Lottie = dynamic(() => import("lottie-react").then((mod) => mod.Lottie), { ssr: false });

export default function ClientNotFoundContent() {
  const { animationData } = useClientNotFoundContent();

  return (
    <div className="flex flex-col items-center">
      {/* Lottie Animation Container */}
      <div className="w-full max-w-125">{animationData ? <Lottie src={animationData} loop={true} autoplay={true} /> : null}</div>
    </div>
  );
}
