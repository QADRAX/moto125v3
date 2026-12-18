import * as React from "react";

export type UseScrollProgressOptions = {
  /** When true, always reports `progress: 1` and skips listeners. */
  disabled?: boolean;
};

export type UseScrollProgressResult = {
  /** 0 at track top → 1 when the sticky stage has fully scrubbed. */
  progress: number;
};

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Maps scroll through `trackRef` to a 0–1 progress for sticky scrub effects.
 * Uses capture-phase scroll so nested scrollers (e.g. Storybook) still update.
 */
export function useScrollProgress(
  trackRef: React.RefObject<Element | null>,
  options: UseScrollProgressOptions = {},
): UseScrollProgressResult {
  const { disabled = false } = options;
  const [progress, setProgress] = React.useState(disabled ? 1 : 0);
  const rafRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (disabled) {
      setProgress(1);
      return;
    }

    const measure = () => {
      rafRef.current = null;
      const el = trackRef.current;
      if (!el) {
        setProgress(0);
        return;
      }

      const rect = el.getBoundingClientRect();
      const trackHeight = rect.height || el.clientHeight;
      const viewportHeight = window.innerHeight || 1;
      const scrollable = Math.max(trackHeight - viewportHeight, 1);
      // Track top at viewport top → 0; after scrolling through sticky range → 1.
      const next = clamp01(-rect.top / scrollable);
      setProgress((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
    };

    const schedule = () => {
      if (rafRef.current != null) return;
      rafRef.current = window.requestAnimationFrame(measure);
    };

    measure();
    // Capture: Storybook / nested overflow containers scroll their own nodes.
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : null;
    if (trackRef.current) ro?.observe(trackRef.current);

    return () => {
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [disabled, trackRef]);

  return { progress };
}
