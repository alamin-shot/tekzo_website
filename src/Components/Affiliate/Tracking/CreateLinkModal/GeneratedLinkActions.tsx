import { Check, Copy, ExternalLink, RotateCcw } from "lucide-react";
import type { useCreateLinkModal } from "@/Components/Affiliate/Tracking/CreateLinkModal/hooks/useCreateLinkModal";

type GeneratedLinkActionsProps = Pick<
  ReturnType<typeof useCreateLinkModal>,
  | "isCopied" | "isLight" | "generatedLink" | "handleReset"
> & {
  handleCopyLink: () => Promise<void>;
};

export default function GeneratedLinkActions({
  handleCopyLink,
  isCopied,
  isLight,
  generatedLink,
  handleReset,
}: GeneratedLinkActionsProps) {
  return (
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
  );
}
