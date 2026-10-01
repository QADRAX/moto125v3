import * as React from "react";

export type MenuSurfaceAnchor = {
  /** CSS `top` in px (viewport). */
  top: number;
  /** CSS `right` in px (viewport) — panel grows leftward. */
  right: number;
  width: number;
  maxHeight: number;
};

const PAD = 8;
const DESKTOP_WIDTH = 224;
const NARROW_BP = 640;

/**
 * Fixed top-right docking for menu surfaces: grow left + down.
 * Width expands on narrow viewports (corner-sheet metaphor).
 */
export function useMenuSurfaceAnchor(
  open: boolean,
  rootRef: React.RefObject<HTMLElement | null>,
): MenuSurfaceAnchor | null {
  const [anchor, setAnchor] = React.useState<MenuSurfaceAnchor | null>(null);

  React.useLayoutEffect(() => {
    if (!open) {
      setAnchor(null);
      return;
    }

    const measure = () => {
      const root = rootRef.current;
      if (!root) return;
      const trigger =
        (root.querySelector(
          '[aria-haspopup="menu"], [aria-haspopup="listbox"], button',
        ) as HTMLElement | null) ??
        (root.firstElementChild as HTMLElement | null);
      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      const narrow = vw < NARROW_BP;
      const width = narrow
        ? Math.max(0, vw - PAD * 2)
        : Math.min(DESKTOP_WIDTH, vw - PAD * 2);
      const right = Math.max(PAD, vw - rect.right);
      const top = rect.bottom + 4;
      const maxHeight = Math.max(120, vh - top - PAD);

      setAnchor({ top, right, width, maxHeight });
    };

    measure();
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, rootRef]);

  return open ? anchor : null;
}
