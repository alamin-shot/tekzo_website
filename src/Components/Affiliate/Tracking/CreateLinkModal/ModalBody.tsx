import PageProductLinkForm from "@/Components/Affiliate/Tracking/CreateLinkModal/PageProductLinkForm";
import { Sparkles } from "lucide-react";
import GeneratedLinkActions from "@/Components/Affiliate/Tracking/CreateLinkModal/GeneratedLinkActions";
import type { useCreateLinkModal } from "@/Components/Affiliate/Tracking/CreateLinkModal/hooks/useCreateLinkModal";
import type { FormEvent } from "react";

interface ModalBodyProps {
  createLinkModal: ReturnType<typeof useCreateLinkModal>;
  handleCreateRefLink: (e: FormEvent<HTMLFormElement>) => void;
  handleCopyLink: () => Promise<void>;
}

export default function ModalBody({ createLinkModal, handleCreateRefLink, handleCopyLink }: ModalBodyProps) {
  const { generatedLink, isLight, isCopied, handleReset, refCode } = createLinkModal;

  return (
    <div className="p-5 sm:p-6 space-y-5">
      <PageProductLinkForm
        createLinkModal={createLinkModal}
        handleCreateRefLink={handleCreateRefLink}
      />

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

          <GeneratedLinkActions
            handleCopyLink={handleCopyLink}
            isCopied={isCopied}
            isLight={isLight}
            generatedLink={generatedLink}
            handleReset={handleReset}
          />

          <p className={`text-[11px] leading-relaxed ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Referral tag <code className={`font-mono font-bold ${isLight ? "text-sky-700" : "text-sky-400"}`}>{refCode}</code> is attached. Any customer who visits this link will be tracked to your account.
          </p>
        </div>
      )}
    </div>
  );
}
