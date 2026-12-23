/** How long a request that only reads data may take before we give up. */
export const READ_TIMEOUT_MS = 20_000;
/** The login check runs before every dashboard page, so it gets less time. */
export const SESSION_CHECK_TIMEOUT_MS = 8_000;

/** True for requests that change nothing, which are the only ones safe to give up on. */
export const isReadRequest = (method: unknown): boolean => {
  const name = String(method || "GET").toUpperCase();
  return name === "GET" || name === "HEAD";
};

/** 504, so callers treat it like any other temporary API failure (never like a 404). */
const timeoutError = (): Error =>
  Object.assign(new Error("The request took too long. Please try again."), { name: "TimeoutError", status: 504 });

/**
 * Rejects when `request` takes longer than `ms`.
 *
 * - Never use it for orders, payments or anything else that writes: the API may
 *   still finish the work, and the customer would then send it a second time.
 * - It is a timer and not an AbortSignal on purpose. Next.js stops sharing
 *   identical requests within a page when a fetch has a signal, which would
 *   send more calls to the API.
 */
export function withReadTimeout<T>(request: Promise<T>, ms: number = READ_TIMEOUT_MS): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(timeoutError()), ms);
  });
  return Promise.race([request, timeout]).finally(() => clearTimeout(timer));
}
