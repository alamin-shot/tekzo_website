import { useState, useEffect } from "react";

export function useClientNotFoundContent() {
  const [animationData, setAnimationData] = useState<unknown>(null);

  // The animation JSON (~627KB raw) must be loaded client-side via a
  // dynamic import, not passed in as a server-component prop — passing it
  // as a prop forces Next.js to serialize the entire object into the RSC
  // flight payload of every page that keeps this boundary "warm".
  useEffect(() => {
    import("@/assets/lottie/not-found.json").then((mod) => setAnimationData(mod.default));
  }, []);

  return { animationData };
}
