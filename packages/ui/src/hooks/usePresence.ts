import * as React from "react";
import { MENU_MOTION_MS } from "../components/generic/molecules/navigation/Menu/Menu.constants.js";

/**
 * Keep a node mounted through its exit transition.
 * `state` is `"open"` | `"closed"` for `data-state` styling.
 */
export function usePresence(
  open: boolean,
  durationMs: number = MENU_MOTION_MS,
): { mounted: boolean; state: "open" | "closed" } {
  const [mounted, setMounted] = React.useState(open);
  const [state, setState] = React.useState<"open" | "closed">(
    open ? "open" : "closed",
  );

  React.useEffect(() => {
    if (open) {
      setMounted(true);
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setState("open"));
      });
      return () => window.cancelAnimationFrame(raf);
    }
    if (!mounted) return;
    setState("closed");
    const t = window.setTimeout(() => setMounted(false), durationMs);
    return () => window.clearTimeout(t);
  }, [open, durationMs, mounted]);

  return { mounted, state };
}
