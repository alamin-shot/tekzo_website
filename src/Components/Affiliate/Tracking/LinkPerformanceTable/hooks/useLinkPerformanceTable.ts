import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";
import type { AffiliateLink } from "@/types/affiliate";

export function useLinkPerformanceTable() {
  const { links, toggleLinkStatus, deleteLink, copyToClipboard, tracking, theme } =
    useAffiliate();

  const isLight = theme === "light";
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all"); // "all" | "product" | "general"
  const [selectedCampaign, setSelectedCampaign] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Extract unique campaigns
  const campaigns = useMemo(() => {
    const set = new Set<string>();
    links.forEach((l) => {
      if (l.campaignName) set.add(l.campaignName);
    });
    return Array.from(set);
  }, [links]);

  // Filtered links
  const filteredLinks = useMemo(() => {
    return links.filter((l) => {
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.linkCode.toLowerCase().includes(q) ||
        l.targetPath.toLowerCase().includes(q) ||
        l.campaignName?.toLowerCase().includes(q);

      const matchesType =
        selectedType === "all" || l.destinationType === selectedType;

      const matchesCampaign =
        selectedCampaign === "all" || l.campaignName === selectedCampaign;

      return matchesSearch && matchesType && matchesCampaign;
    });
  }, [links, searchTerm, selectedType, selectedCampaign]);

  const handleCopyLink = async (link: AffiliateLink) => {
    const shortUrl = `https://www.tekzo.com.bd/go/${link.linkCode}`;
    const ok = await copyToClipboard(shortUrl, `Short link for "${link.title}"`);
    if (ok) {
      setCopiedId(link.id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  const getSourceBadge = (source: string) => {
    const s = (source || "").toLowerCase();
    switch (s) {
      case "youtube":
        return {
          bg: isLight ? "bg-red-50 text-red-700 border-red-200" : "bg-red-500/10 text-red-400 border-red-500/20",
          label: "YouTube",
        };
      case "facebook":
        return {
          bg: isLight ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-blue-500/10 text-blue-400 border-blue-500/20",
          label: "Facebook",
        };
      case "instagram":
        return {
          bg: isLight ? "bg-pink-50 text-pink-700 border-pink-200" : "bg-pink-500/10 text-pink-400 border-pink-500/20",
          label: "Instagram",
        };
      case "google":
        return {
          bg: isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
          label: "Google SEO",
        };
      case "telegram":
        return {
          bg: isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 text-sky-400 border-sky-500/20",
          label: "Telegram",
        };
      default:
        return {
          bg: isLight ? "bg-slate-100 text-slate-700 border-slate-200" : "bg-slate-500/10 text-slate-400 border-slate-500/20",
          label: source || "Direct",
        };
    }
  };

  return {
    isLight, filteredLinks, searchTerm, setSearchTerm, setSelectedType, selectedType,
    campaigns, selectedCampaign, setSelectedCampaign, copiedId, getSourceBadge,
    toggleLinkStatus, handleCopyLink, deleteLink,
  };
}
