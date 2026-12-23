import { useState } from "react";
import type { SocialProvider } from "@/types/social";

export function useSocialLoginButtons() {
  const [busy, setBusy] = useState<SocialProvider | null>(null);
  const [message, setMessage] = useState("");

  return { busy, setBusy, setMessage, message };
}
