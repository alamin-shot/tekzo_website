"use client";
import type { FormEvent } from "react";
import type { CreateLinkModalProps } from "@/types/props/affiliate";
import { STORE_URL } from "@/lib/affiliate/routes";

import React, { useState, useEffect, useCallback } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  X,
  Link2,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

export default function CreateLinkModal({ isOpen, onClose }: CreateLinkModalProps) {
  const { tracking, profile, copyToClipboard, createTrackingLink, theme } = useAffiliate();
  const isLight = theme === "light";

  const [inputUrl, setInputUrl] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState("");

  const refCode = tracking?.masterCode || profile?.trackingCode || "AFF-K8X29";

  const handleReset = useCallback(() => {
    setInputUrl("");
    setGeneratedLink("");
    setIsCopied(false);
    setError("");
  }, []);

  const handleClose = useCallback(() => {
    handleReset();
    if (onClose) onClose();
  }, [handleReset, onClose]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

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
        <div className={`p-5 sm:p-6 border-b flex items-center justify-between ${
          isLight ? "bg-slate-50/90 border-slate-200" : "bg-dash-surface/80 border-dash-border"
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md">
              <Link2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className={`text-base sm:text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  Create Referral Link
                </h3>
                <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] border font-mono ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/20"
                }`}>
                  {refCode}
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Paste any link to generate your affiliate tracking URL
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
              isLight
                ? "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
                : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <form onSubmit={handleCreateRefLink} className="space-y-4">
            <div>
              <label
                htmlFor="ref-input-url"
                className={`block text-xs font-bold uppercase tracking-wider mb-2 ${
                  isLight ? "text-slate-600" : "text-dash-text-muted"
                }`}
              >
                Page or Product Link
              </label>
              <div className="relative">
                <input
                  id="ref-input-url"
                  type="text"
                  value={inputUrl}
                  onChange={(e) => {
                    setInputUrl(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="https://www.tekzo.com.bd/product/... or /shop"
                  className={`w-full px-4 py-3 rounded-2xl border text-xs sm:text-sm font-mono focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30 transition pr-10 ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                      : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted"
                  }`}
                />
                {inputUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setInputUrl("");
                      setError("");
                    }}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg ${
                      isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {error && (
                <div className={`flex items-center gap-1.5 mt-2 text-xs font-medium ${
                  isLight ? "text-rose-600" : "text-rose-400"
                }`}>
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create Ref Link</span>
            </button>
          </form>

          {/* Generated Result */}
          {generatedLink && (
            <div className={`p-4 rounded-2xl border space-y-3 animate-in fade-in-50 duration-200 ${
              isLight ? "bg-sky-50/50 border-sky-200" : "bg-dash-surface border-sky-500/30"
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                  isLight ? "text-slate-600" : "text-dash-text-muted"
                }`}>
                  <Sparkles className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                  Generated Referral Link
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                }`}>
                  Ready to Share
                </span>
              </div>

              <div className={`p-3 rounded-xl border ${
                isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
              }`}>
                <p className={`font-mono text-xs break-all select-all font-medium ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}>
                  {generatedLink}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer border ${
                    isCopied
                      ? isLight
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 shadow-xs"
                        : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30 shadow-sm"
                      : "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white border-transparent shadow-md"
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className={`w-4 h-4 ${isLight ? "text-emerald-700" : "text-emerald-400"}`} />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>

                <a
                  href={generatedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-xl border transition flex items-center justify-center cursor-pointer ${
                    isLight
                      ? "bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900"
                      : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                  }`}
                  title="Open link in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className={`p-2.5 rounded-xl border transition flex items-center justify-center cursor-pointer ${
                    isLight
                      ? "bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900"
                      : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                  }`}
                  title="Reset and create another"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <p className={`text-[11px] leading-relaxed ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Referral tag <code className={`font-mono font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>{refCode}</code> is attached. Any customer who visits this link will be tracked to your account.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
