import * as React from "react";

export type UseBreadcrumbCompactOptions = {
  /** Compact mode only when there is at least one ancestor + current. */
  enabled: boolean;
  /** Remeasure when trail labels / hrefs change. */
  deps: unknown;
};

/**
 * Detects when the inline current crumb would ellipsize (`…`) and toggles
 * compact two-line mode. Measures the inline layer even while faded out so
 * widening the dock can exit compact without layout jump.
 */
export function useBreadcrumbCompact({
  enabled,
  deps,
}: UseBreadcrumbCompactOptions): {
  compact: boolean;
  inlineRef: React.RefObject<HTMLElement | null>;
  currentRef: React.RefObject<HTMLElement | null>;
} {
  const [compact, setCompact] = React.useState(false);
  const inlineRef = React.useRef<HTMLElement | null>(null);
  const currentRef = React.useRef<HTMLElement | null>(null);

  React.useLayoutEffect(() => {
    if (!enabled) {
      setCompact(false);
      return;
    }

    const measure = () => {
      const current = currentRef.current;
      if (!current) return;
      const truncated = current.scrollWidth > current.clientWidth + 1;
      setCompact(truncated);
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(measure);
    const inline = inlineRef.current;
    if (inline) ro.observe(inline);
    const parent = inline?.parentElement;
    if (parent) ro.observe(parent);
    return () => ro.disconnect();
  }, [enabled, deps]);

  return { compact, inlineRef, currentRef };
}
