"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { menuSurfaceVariants } from "./MenuSurface.variants.js";
import type { MenuSurfaceProps } from "./MenuSurface.type.js";

/** Absolute bordered dropdown panel for filter / view / sort menus. */
export function MenuSurface({
  children,
  placement = "bottom",
  align = "left",
  size = "md",
  role = "listbox",
  ...rest
}: MenuSurfaceProps) {
  return (
    <div
      role={role}
      className={cn(menuSurfaceVariants({ placement, align, size }))}
      {...rest}
    >
      {children}
    </div>
  );
}
