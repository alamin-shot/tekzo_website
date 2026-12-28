import { useLayoutEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

/** Shows a native <dialog> as long as it is mounted; Escape and a click beside it close it. */
export function useModalDialog(onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useBodyScrollLock(true);

  // A layout effect: its cleanup runs while the dialog is still on the page, and only
  // then does closing it give the focus back to the opener
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  const onClick = (event: MouseEvent) => {
    if (event.target === ref.current) onClose();
  };

  return { ref, onClick, onCancel: onClose };
}
