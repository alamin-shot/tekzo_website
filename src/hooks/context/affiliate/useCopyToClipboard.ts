import { useCallback } from "react";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UseCopyToClipboardParams = Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function useCopyToClipboard({ showToast }: UseCopyToClipboardParams) {
  const copyToClipboard = useCallback(
    async (text: string, label = "Item") => {
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        showToast(`Copied ${label} to clipboard: ${text}`, "success", "Copied!");
        return true;
      } catch {
        showToast("Failed to copy to clipboard", "error");
        return false;
      }
    },
    [showToast],
  );

  return { copyToClipboard };
}
