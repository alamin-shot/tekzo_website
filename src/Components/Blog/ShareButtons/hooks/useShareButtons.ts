import { useState } from "react";

interface UseShareButtonsParams {
  url: unknown;
  title: unknown;
}

export function useShareButtons({ url, title }: UseShareButtonsParams) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(String(url || ""));
  const encodedTitle = encodeURIComponent(String(title || ""));

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
  };

  const openShareWindow = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer,width=600,height=500");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(String(url || window.location.href));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy Link Error:", err);
    }
  };

  return { openShareWindow, shareLinks, copyLink, copied };
}
