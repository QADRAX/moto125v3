"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import {
  menuPanelSurfaceClassName,
  menuPanelVariants,
} from "./MenuPanel.variants.js";
import type { MenuPanelProps } from "./MenuPanel.type.js";

/** Dropdown panel positioned under a menu trigger. */
export function MenuPanel({
  component: Component = "div",
  className,
  sx,
  open = false,
  children,
  ...rest
}: MenuPanelProps) {
  return (
    <Component
      tabIndex={-1}
      className={cn(menuPanelVariants({ open }), className)}
      {...rest}
    >
      <div className={cn(menuPanelSurfaceClassName, sxToClassName(sx))}>
        {children}
      </div>
    </Component>
  );
}
