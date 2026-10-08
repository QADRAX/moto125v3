import * as React from "react";
import { RESPONSIVE_REVEAL_MS } from "../../../../../utils/responsiveReveal.js";

/** Actions may use at most this fraction of the dock bar before labels collapse. */
export const DOCK_ACTIONS_MAX_FRACTION = 0.5;

/**
 * Collapse dock action labels when their natural width would exceed ~50% of the
 * bar. Children must not flex-shrink (see theme.css) or overflow is invisible
 * and Tipo gets clipped instead of compacting.
 */
export function useDockActionsCompact(enabled: boolean): {
  compact: boolean;
  /** True after the first measure pass (safe to arm label transitions). */
  measured: boolean;
  actionsRef: React.RefObject<HTMLElement | null>;
} {
  const [compact, setCompact] = React.useState(false);
  const [measured, setMeasured] = React.useState(!enabled);
  const actionsRef = React.useRef<HTMLElement | null>(null);
  const fullWidthRef = React.useRef(0);
  const lockUntilRef = React.useRef(0);

  React.useLayoutEffect(() => {
    if (!enabled) {
      setCompact(false);
      setMeasured(true);
      fullWidthRef.current = 0;
      lockUntilRef.current = 0;
      return;
    }

    const measure = () => {
      const el = actionsRef.current;
      const bar = el?.parentElement;
      if (!el || !bar) return;
      if (performance.now() < lockUntilRef.current) return;

      const maxActions = bar.clientWidth * DOCK_ACTIONS_MAX_FRACTION;
      // scrollWidth with flex-shrink:0 children = natural labeled/icon width
      const need = el.scrollWidth;

      setCompact((prev) => {
        if (!prev) {
          fullWidthRef.current = Math.max(fullWidthRef.current, need);
          if (need > maxActions + 1) {
            lockUntilRef.current = performance.now() + RESPONSIVE_REVEAL_MS + 40;
            return true;
          }
          return false;
        }
        if (fullWidthRef.current <= maxActions - 8) {
          lockUntilRef.current = performance.now() + RESPONSIVE_REVEAL_MS + 40;
          return false;
        }
        return true;
      });
    };

    measure();
    setMeasured(true);
    if (typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(measure);
    const el = actionsRef.current;
    if (el) {
      ro.observe(el);
      const bar = el.parentElement;
      if (bar) ro.observe(bar);
    }
    // Re-measure after label width transitions.
    const t = window.setTimeout(measure, RESPONSIVE_REVEAL_MS + 50);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [enabled, compact]);

  return { compact, measured, actionsRef };
}
