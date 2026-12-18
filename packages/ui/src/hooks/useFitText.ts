import * as React from "react";

export type UseFitTextOptions = {
  /** Minimum font size in px. @default 10 */
  minPx?: number;
  /** Dependency that forces a remeasure (e.g. breadcrumb labels). */
  deps?: unknown;
};

/**
 * Shrinks `fontSize` on `ref` until `scrollWidth <= clientWidth` (or minPx).
 * Resets to the element's CSS font-size before each measure.
 * Also observes the parent so flex siblings (dock actions) trigger a re-fit.
 */
export function useFitText<T extends HTMLElement>(
  options: UseFitTextOptions = {},
): React.RefObject<T | null> {
  const { minPx = 10, deps } = options;
  const ref = React.useRef<T | null>(null);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fit = () => {
      el.style.fontSize = "";
      const base = Number.parseFloat(getComputedStyle(el).fontSize);
      if (!Number.isFinite(base) || base <= 0) return;

      let size = base;
      el.style.fontSize = `${size}px`;

      let guard = 0;
      while (el.scrollWidth > el.clientWidth + 1 && size > minPx && guard < 48) {
        size = Math.max(minPx, size - 0.5);
        el.style.fontSize = `${size}px`;
        guard += 1;
      }
    };

    fit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const parent = el.parentElement;
    if (parent) ro.observe(parent);
    return () => {
      ro.disconnect();
      el.style.fontSize = "";
    };
  }, [minPx, deps]);

  return ref;
}
