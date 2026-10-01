"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { menuSurfaceVariants } from "./MenuSurface.variants.js";
import type { MenuSurfaceProps } from "./MenuSurface.type.js";

const SIDE_PLACEMENTS = new Set(["left", "right", "cover", "anchored"]);

/** Absolute bordered dropdown panel for filter / view / sort menus. */
export function MenuSurface({
  children,
  placement = "bottom",
  align = "left",
  size = "md",
  role = "listbox",
  className,
  ...rest
}: MenuSurfaceProps) {
  // Side / cover placements pin horizontally themselves — applying align
  // `left`/`right` would fight `right-full` / `left-full` in the CSS cascade.
  const resolvedAlign = SIDE_PLACEMENTS.has(placement ?? "")
    ? undefined
    : align;

  return (
    <div
      role={role}
      className={cn(
        menuSurfaceVariants({
          placement,
          ...(resolvedAlign ? { align: resolvedAlign } : null),
          size,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
