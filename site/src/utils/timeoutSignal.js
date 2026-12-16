// A signal that aborts after `ms` or when the caller's signal aborts.
// It replaces AbortSignal.any, which is missing in Safari before 17.4,
// Chrome before 116 and Firefox before 124.
export function timeoutSignal(ms, signal) {
  const controller = new AbortController();
  const follow = () => controller.abort(signal.reason);
  const timer = setTimeout(() => {
    controller.abort(new DOMException("Request timed out.", "TimeoutError"));
  }, ms);
  if (signal?.aborted) follow();
  else signal?.addEventListener("abort", follow, { once: true });
  return {
    signal: controller.signal,
    // True only when the time ran out, not when the caller cancelled.
    timedOut: () => controller.signal.aborted && !signal?.aborted,
    done() {
      clearTimeout(timer);
      signal?.removeEventListener("abort", follow);
    },
  };
}
