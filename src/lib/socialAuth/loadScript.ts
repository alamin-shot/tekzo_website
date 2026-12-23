export const scripts = new Map<string, Promise<void>>();

export function loadScript(src: string): Promise<void> {
  const cached = scripts.get(src);
  if (cached) return cached;
  const promise = new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      scripts.delete(src);
      reject(new Error("Could not load the sign-in service. Check your connection and try again."));
    };
    document.head.appendChild(el);
  });
  scripts.set(src, promise);
  return promise;
}
