import type { SnapGridProps } from "./SnapGrid.type.js";
import { snapGridVariants } from "./SnapGrid.variants.js";

/**
 * Grid whose cells rise as they come into view; on phones, a rail to swipe.
 * The links inside keep it reachable with the keyboard.
 */
export function SnapGrid({ cell, children }: SnapGridProps) {
  return <div className={snapGridVariants({ cell })}>{children}</div>;
}
