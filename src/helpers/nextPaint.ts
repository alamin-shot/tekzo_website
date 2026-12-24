/**
 * Resolves once the browser has shown the latest change (for example "Adding…"
 * on a button), so heavy work after it doesn't hold back the reaction to a tap.
 * The timer covers a tab in the background, which paints nothing.
 */
export function nextPaint(): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, 100);
    requestAnimationFrame(() => setTimeout(() => {
      clearTimeout(timer);
      resolve();
    }, 0));
  });
}
