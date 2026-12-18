import * as React from "react";

const BP_PX = {
  sm: 640,
  md: 768,
  lg: 1024,
} as const;

export type MinBreakpoint = keyof typeof BP_PX;

function subscribeViewport(onChange: () => void) {
  if (typeof ResizeObserver === "undefined") {
    window.addEventListener("resize", onChange);
    return () => {
      window.removeEventListener("resize", onChange);
    };
  }
  const ro = new ResizeObserver(onChange);
  ro.observe(document.documentElement);
  window.addEventListener("resize", onChange);
  return () => {
    ro.disconnect();
    window.removeEventListener("resize", onChange);
  };
}

function viewportMin(px: number): boolean {
  return document.documentElement.clientWidth >= px;
}

/**
 * True when the document viewport is at least the given breakpoint.
 * Uses ResizeObserver + resize (not only matchMedia) so Storybook canvas
 * resizes and window drags both drive the same crossfade path.
 */
export function useMinBreakpoint(bp: MinBreakpoint): boolean {
  const px = BP_PX[bp];
  return React.useSyncExternalStore(
    subscribeViewport,
    () => viewportMin(px),
    () => false,
  );
}

/**
 * When `bp` is set, returns whether that min-width matches; when unset,
 * returns `true` and does not care about viewport.
 */
export function useOptionalMinBreakpoint(
  bp: MinBreakpoint | undefined,
): boolean {
  const px = bp ? BP_PX[bp] : null;
  return React.useSyncExternalStore(
    (onChange) => {
      if (px == null) return () => undefined;
      return subscribeViewport(onChange);
    },
    () => (px == null ? true : viewportMin(px)),
    () => (px == null ? true : false),
  );
}
