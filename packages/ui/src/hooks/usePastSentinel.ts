import * as React from "react";

export type UsePastSentinelOptions = {
  /** When false, always reports past=false and skips observers. */
  enabled?: boolean;
  /**
   * Shrinks the top of the intersection root (e.g. site header height).
   * CSS lengths accepted by IntersectionObserver (`px` recommended).
   * @default "-56px"
   */
  rootMarginTop?: string;
};

export type UsePastSentinelResult = {
  /** True once the sentinel has scrolled out of the (inset) viewport. */
  past: boolean;
};

/**
 * Tracks whether `sentinelRef` has left the viewport past the top inset
 * (typical: below a sticky site header). Used to reveal overlay docks.
 */
export function usePastSentinel(
  sentinelRef: React.RefObject<Element | null>,
  options: UsePastSentinelOptions = {},
): UsePastSentinelResult {
  const { enabled = true, rootMarginTop = "-56px" } = options;
  const [past, setPast] = React.useState(false);

  React.useEffect(() => {
    if (!enabled) {
      setPast(false);
      return;
    }
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setPast(false);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setPast(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
        rootMargin: `${rootMarginTop} 0px 0px 0px`,
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [enabled, sentinelRef, rootMarginTop]);

  return { past };
}
