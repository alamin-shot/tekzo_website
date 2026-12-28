"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import Notice from "@/Components/Showcase/Notice";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { useModalDialog } from "@/hooks/Showcase/useModalDialog";
import css from "@/app/styles/showcase/dialog.module.css";

interface DialogFrameProps {
  label: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
}

export default function DialogFrame({ label, className, onClose, children }: DialogFrameProps) {
  const dialog = useModalDialog(onClose);
  return (
    <dialog {...dialog} aria-label={label} className={`${css.dialog} ${className}`}>
      {/* Everything is inside this box, so a click on the <dialog> itself is a click beside it */}
      <div className="relative">
        {children}
        <button type="button" onClick={onClose} aria-label="Close" className={`${BUTTON.icon} absolute right-6.5 top-6.5 z-10 size-[54px] max-md:right-3 max-md:top-3 max-md:size-11`}>
          <X className="size-5" strokeWidth={1.8} aria-hidden />
        </button>
      </div>
      {/* The page's own message area is behind the backdrop now */}
      <Notice />
    </dialog>
  );
}
