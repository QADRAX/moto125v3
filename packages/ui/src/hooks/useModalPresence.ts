import * as React from "react";
import { usePresence } from "./usePresence.js";

/** Longest exit in theme.css (`ui-modal-*`), with a little room. */
const MODAL_EXIT_MS = 220;

/**
 * Keeps a modal surface on screen while it leaves. `stateProps` go on its
 * root: they start the exit motion and take it away from users meanwhile.
 */
export function useModalPresence(open: boolean) {
  const { mounted } = usePresence(open, MODAL_EXIT_MS);
  return {
    mounted: open || mounted,
    stateProps: open
      ? { "data-state": "open" }
      : { "data-state": "closed", inert: true, "aria-hidden": true },
  };
}

/** `value` while open; then the last one, so a leaving dialog does not change. */
export function useLastOpen<T>(open: boolean, value: T): T {
  const last = React.useRef(value);
  React.useEffect(() => {
    if (open) last.current = value;
  });
  return open ? value : last.current;
}
