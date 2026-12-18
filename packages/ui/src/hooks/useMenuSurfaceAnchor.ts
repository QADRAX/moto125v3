import * as React from "react";

export type MenuSurfaceAnchorSide = "down" | "up";

/** `flush` = pin to trigger (sm+); `sheet` = full-width inset overlay (< sm). */
export type MenuSurfaceAnchorLayout = "flush" | "sheet";

export type MenuSurfaceAnchor = {
  /** CSS `top` in px (viewport) — used when opening downward. */
  top?: number;
  /** CSS `bottom` in px (viewport) — used when opening upward. */
  bottom?: number;
  /** CSS `left` in px — set for sheet layout (full-bleed). */
  left?: number;
  /** CSS `right` in px (viewport) — panel grows leftward when flush. */
  right: number;
  width: number | "auto";
  maxHeight: number;
  side: MenuSurfaceAnchorSide;
  layout: MenuSurfaceAnchorLayout;
};

const PAD = 8;
const DESKTOP_WIDTH = 240;
/** Matches Tailwind / useMinBreakpoint `sm`. */
export const MENU_SURFACE_NARROW_BP = 640;

export type MenuSurfaceTriggerRect = {
  top: number;
  bottom: number;
  left: number;
  right: number;
};

/**
 * Pure measure — flush-right under/over the trigger on sm+;
 * full-width sheet overlay below `sm` (submenus cover this sheet).
 */
export function computeMenuSurfaceAnchor(
  rect: MenuSurfaceTriggerRect,
  vw: number,
  vh: number,
  side: MenuSurfaceAnchorSide,
): MenuSurfaceAnchor {
  const narrow = vw < MENU_SURFACE_NARROW_BP;

  if (side === "up") {
    const bottom = Math.max(PAD, vh - rect.top + 4);
    const maxHeight = Math.max(140, rect.top - PAD - 4);
    if (narrow) {
      return {
        bottom,
        left: PAD,
        right: PAD,
        width: "auto",
        maxHeight,
        side,
        layout: "sheet",
      };
    }
    return {
      bottom,
      maxHeight,
      side,
      layout: "flush",
      ...flushHorizontal(rect.right, vw),
    };
  }

  const top = rect.bottom + 4;
  const maxHeight = Math.max(140, vh - top - PAD);
  if (narrow) {
    return {
      top,
      left: PAD,
      right: PAD,
      width: "auto",
      maxHeight,
      side,
      layout: "sheet",
    };
  }
  return {
    top,
    maxHeight,
    side,
    layout: "flush",
    ...flushHorizontal(rect.right, vw),
  };
}

/** Pin panel’s right edge to the trigger; shrink/shift if near the left edge. */
function flushHorizontal(
  triggerRight: number,
  vw: number,
): { right: number; width: number } {
  const preferredRight = Math.max(PAD, vw - triggerRight);
  const roomLeft = Math.max(0, vw - preferredRight - PAD);
  let width = Math.min(DESKTOP_WIDTH, roomLeft);
  let right = preferredRight;
  if (width < 160) {
    width = Math.min(DESKTOP_WIDTH, Math.max(160, vw - PAD * 2));
    // Keep as far right as possible without overflowing.
    right = Math.max(PAD, Math.min(preferredRight, vw - PAD - width));
  }
  return { right, width };
}

/**
 * Fixed corner docking for menu surfaces.
 * - sm+: flush to the trigger’s right edge, grow left + down/up
 * - &lt;sm: full-width sheet (left/right inset), so drill-in submenus aren’t clipped
 */
export function useMenuSurfaceAnchor(
  open: boolean,
  rootRef: React.RefObject<HTMLElement | null>,
  side: MenuSurfaceAnchorSide = "down",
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
      setAnchor(
        computeMenuSurfaceAnchor(
          {
            top: rect.top,
            bottom: rect.bottom,
            left: rect.left,
            right: rect.right,
          },
          vw,
          vh,
          side,
        ),
      );
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, rootRef, side]);

  return open ? anchor : null;
}
