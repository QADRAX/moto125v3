import * as React from "react";
import { MEDIA_PRELOAD_ROOT_MARGIN } from "../utils/mediaReveal.js";

export type UseMediaInViewOptions = {
  /** When false, always reports inRange and skips IO. */
  enabled?: boolean;
  /** Dependency that resets observation (e.g. image src). */
  resetKey?: unknown;
  rootMargin?: string;
};

/**
 * Fires once when `ref` intersects the viewport (preload gate for lazy media).
 */
export function useMediaInView<T extends Element>(
  options: UseMediaInViewOptions = {},
): {
  ref: React.RefObject<T | null>;
  inRange: boolean;
  /** Mutated when the element enters range (or when enabled=false). */
  enteredAtRef: React.MutableRefObject<number>;
} {
  const {
    enabled = true,
    resetKey,
    rootMargin = MEDIA_PRELOAD_ROOT_MARGIN,
  } = options;

  const ref = React.useRef<T | null>(null);
  const enteredAtRef = React.useRef(0);
  const [inRange, setInRange] = React.useState(!enabled);

  React.useEffect(() => {
    if (!enabled) {
      enteredAtRef.current = performance.now();
      setInRange(true);
      return;
    }
    setInRange(false);
    enteredAtRef.current = 0;
  }, [resetKey, enabled]);

  React.useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      enteredAtRef.current = performance.now();
      setInRange(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          enteredAtRef.current = performance.now();
          setInRange(true);
          io.disconnect();
        }
      },
      { root: null, rootMargin, threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [resetKey, enabled, rootMargin]);

  return { ref, inRange, enteredAtRef };
}
