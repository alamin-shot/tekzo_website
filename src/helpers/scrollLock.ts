// Tracks nested lock calls so multiple modals can co-exist safely
let lockCount = 0;

// Phones draw their scrollbar on top of the page, so its width is always 0.
// Measuring it there would only make the tap wait for a full page layout (INP).
const scrollbarWidthNow = () =>
  /Android|iPhone/.test(navigator.userAgent) ? 0 : window.innerWidth - document.documentElement.clientWidth;

export function lockScroll(): void {
  if (typeof window === "undefined") return;
  if (lockCount === 0) {
    // Measure scrollbar width before hiding it
    const scrollbarWidth = scrollbarWidthNow();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
    // Compensate for the removed scrollbar so content doesn't jump right
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }
  lockCount++;
}

export function unlockScroll(): void {
  if (typeof window === "undefined") return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    document.body.style.overscrollBehavior = "";
    document.body.style.paddingRight = "";
  }
}
