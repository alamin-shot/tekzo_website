import { useCallback } from "react";
import { sameId } from "@/helpers/context/affiliate/affiliate.helpers";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UseAffiliateLinksParams = Pick<
  ReturnType<typeof useAffiliateData>,
  | "links" | "setLinks"
> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function useAffiliateLinks({ links, setLinks, showToast }: UseAffiliateLinksParams) {
  const toggleLinkStatus = useCallback(
    (linkId: string) => {
      const target = links.find((l) => l.id === linkId);
      if (!target) return;
      const next = target.status === "Active" ? "Paused" : "Active";
      setLinks((prev) => prev.map((l) => (l.id === linkId ? { ...l, status: next } : l)));
      showToast(`Link "${target.title}" is now ${next}.`, "info", "Status Updated");
    },
    [links, setLinks, showToast],
  );

  const deleteLink = useCallback(
    (linkId: string) => {
      setLinks((prev) => prev.filter((l) => l.id !== linkId));
      showToast("Tracking link removed from active listings.", "info", "Link Deleted");
    },
    [setLinks, showToast],
  );

  const getLinkById = useCallback(
    (linkId: string | null | undefined) =>
      linkId ? links.find((l) => sameId(l.id, linkId) || sameId(l.linkCode, linkId)) || null : null,
    [links],
  );

  return { toggleLinkStatus, deleteLink, getLinkById };
}
