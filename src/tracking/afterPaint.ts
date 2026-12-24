// Runs tracking work after the browser has shown its reaction to a tap, in the
// order it was given. If the page is closed or hidden first, it runs at once,
// so nothing is lost.

const tasks: (() => void)[] = [];

function runNext(): void {
  try {
    tasks.shift()?.();
  } catch (error) {
    reportError(error); // same as an error in the tag itself: logged, and the rest continues
  }
}

export function runAllNow(): void {
  while (tasks.length) runNext();
}

export function afterPaint(task: () => void): void {
  tasks.push(task);
  if (document.visibilityState === "hidden") return runAllNow();
  // Each task waits for its own paint, and a new tap can get in between two of them.
  requestAnimationFrame(() => setTimeout(runNext, 0));
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", runAllNow);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") runAllNow();
  });
}
