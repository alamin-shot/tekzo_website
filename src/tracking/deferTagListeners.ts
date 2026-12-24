import { afterPaint } from "@/tracking/afterPaint";

// The Google, Meta, TikTok and Clarity scripts listen to every tap on the page
// and run inside it, before the browser can show the result: TikTok's alone took
// 30 to 130 ms per tap on a slow phone (INP). From here on their listeners get
// the same event just after the paint. Our own listeners are not touched.

const DEFERRED = new Set(["click", "pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "keydown", "keyup", "input", "change"]);

/** True when a script from another website is making the current call. */
export function isOutsideCaller(stack: string, origin: string): boolean {
  return (stack.match(/https?:\/\/[^\s/)]+/g) ?? []).some((address) => address !== origin);
}

function deferred(listener: EventListenerOrEventListenerObject): EventListener {
  return (event) => {
    const { currentTarget } = event;
    const path = event.composedPath();
    afterPaint(() => {
      // The browser empties these two once the event is over.
      Object.defineProperties(event, {
        currentTarget: { value: currentTarget, configurable: true },
        composedPath: { value: () => path, configurable: true },
      });
      if (typeof listener === "function") listener.call(currentTarget, event);
      else listener.handleEvent(event);
    });
  };
}

let isInstalled = false;

/** Call once, just before the tag manager loads. */
export function deferTagListeners(): void {
  if (isInstalled) return;
  isInstalled = true;
  const wrappers = new WeakMap<object, EventListener>();

  for (const target of [window, document, document.documentElement, document.body]) {
    const add = target.addEventListener.bind(target) as EventTarget["addEventListener"];
    const remove = target.removeEventListener.bind(target) as EventTarget["removeEventListener"];

    target.addEventListener = (type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions) => {
      if (!listener || !DEFERRED.has(type) || !isOutsideCaller(new Error().stack ?? "", window.location.origin)) return add(type, listener, options);
      const wrapper = wrappers.get(listener) ?? deferred(listener);
      wrappers.set(listener, wrapper);
      add(type, wrapper, options);
    };
    target.removeEventListener = (type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions) => {
      remove(type, listener, options);
      const wrapper = listener && wrappers.get(listener);
      if (wrapper) remove(type, wrapper, options);
    };
  }
}
