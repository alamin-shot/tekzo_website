import {
  useRef,
  useEffect,
  type RefObject,
  type Dispatch,
  type SetStateAction,
} from "react";
import { lockScroll, unlockScroll } from "@/helpers/scrollLock";

interface UseSearchModalOverlayParams {
  isModalOpen: boolean;
  micRef: RefObject<HTMLButtonElement | null>;
  clearBtnRef: RefObject<HTMLButtonElement | null>;
  inputRef: RefObject<HTMLInputElement | null>;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

export function useSearchModalOverlay({ isModalOpen, micRef, clearBtnRef, inputRef, setIsModalOpen }: UseSearchModalOverlayParams) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      // `contains(e.target)`: event targets here are DOM nodes.
      const target = e.target instanceof Node ? e.target : null;
      if (micRef?.current?.contains(target)) return;
      if (target instanceof Element && target.closest("[data-mic-button]")) return;
      if (clearBtnRef?.current?.contains(target)) return;
      if (
        modalRef.current &&
        !modalRef.current.contains(target) &&
        inputRef?.current &&
        !inputRef.current.contains(target)
      ) {
        setIsModalOpen(false);
      }
    };

    // Pause page videos (hero banner, reels) hidden behind the modal so iOS
    // isn't decoding them while the keyboard opens — that memory spike is
    // what made Chrome on iPhone kill the tab. Resumed on close.
    const pausedVideos: HTMLVideoElement[] = [];
    document.querySelectorAll("video").forEach((video) => {
      if (modalRef.current?.contains(video) || video.paused) return;
      video.pause();
      pausedVideos.push(video);
    });

    lockScroll();
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      unlockScroll();
      pausedVideos.forEach((video) => video.play().catch(() => {}));
    };
  }, [isModalOpen, micRef, clearBtnRef, inputRef, setIsModalOpen]);

  return { modalRef };
}
