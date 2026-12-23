"use client";
import type { FormEvent } from "react";
import type { CreateLinkModalProps } from "@/types/props/affiliate";
import { STORE_URL } from "@/lib/affiliate/routes";

import { useCreateLinkModal } from "@/Components/Affiliate/Tracking/CreateLinkModal/hooks/useCreateLinkModal";
import ModalHeader from "@/Components/Affiliate/Tracking/CreateLinkModal/ModalHeader";
import ModalBody from "@/Components/Affiliate/Tracking/CreateLinkModal/ModalBody";

export default function CreateLinkModal({ isOpen, onClose }: CreateLinkModalProps) {
  const createLinkModal = useCreateLinkModal({ onClose, isOpen });
  const {
    inputUrl, setError, refCode, setGeneratedLink, setIsCopied, createTrackingLink,
    generatedLink, copyToClipboard, handleClose, isLight,
  } = createLinkModal;

  if (!isOpen) return null;

  const handleCreateRefLink = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = inputUrl.trim();

    if (!trimmed) {
      setError("Please enter a link or URL to generate a referral link.");
      return;
    }

    // Referral links always point at the live store, whatever host the portal runs on.
    let parsed: URL;
    try {
      parsed = /^https?:\/\//i.test(trimmed)
        ? new URL(trimmed)
        : new URL(trimmed.startsWith("/") ? trimmed : `/${trimmed}`, STORE_URL);
    } catch {
      setError("That doesn't look like a valid link. Paste a Tekzo page URL or a path like /shop.");
      return;
    }
    if (!/(^|\.)tekzo\.com\.bd$/i.test(parsed.hostname)) {
      setError("Only Tekzo store links (tekzo.com.bd) can be turned into referral links.");
      return;
    }

    parsed.searchParams.set("ref", refCode);
    const finalUrl = `${STORE_URL}${parsed.pathname}${parsed.search}`;
    setError("");
    setGeneratedLink(finalUrl);
    setIsCopied(false);

    // Register it as a tracked link so it shows up in Link Performance.
    const isProduct = parsed.pathname.startsWith("/product/");
    const slug = parsed.pathname.split("/").filter(Boolean).pop() || "home";
    void createTrackingLink({
      title: isProduct ? slug.replace(/-/g, " ") : parsed.pathname === "/" ? "Tekzo Home" : `Tekzo ${parsed.pathname}`,
      destinationType: isProduct ? "product" : "general",
      targetPath: parsed.pathname,
      targetProductName: isProduct ? slug.replace(/-/g, " ") : "Store Destination",
      campaignName: "custom-link",
    });
  };

  const handleCopyLink = async () => {
    if (!generatedLink) return;
    const ok = await copyToClipboard(generatedLink, "Referral Link");
    if (ok) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in-50 duration-200"
      onClick={handleClose}
    >
      <div
        className={`relative w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <ModalHeader isLight={isLight} refCode={refCode} handleClose={handleClose} />

        {/* Modal Body */}
        <ModalBody
          createLinkModal={createLinkModal}
          handleCreateRefLink={handleCreateRefLink}
          handleCopyLink={handleCopyLink}
        />
      </div>
    </div>
  );
}
