"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import {
  menuPanelSurfaceStyles,
  menuPanelVariants,
} from "./MenuPanel.variants.js";
import type { MenuPanelProps } from "./MenuPanel.type.js";

/** Dropdown panel positioned under a menu trigger. */
export function MenuPanel({
  component: Component = "div",
  sx,
  open = false,
  children,
  ...rest
}: MenuPanelProps) {
  return (
    <Component
      tabIndex={-1}
      className={cn(menuPanelVariants({ open }))}
      {...rest}
    >
      <div className={cn(menuPanelSurfaceStyles, sxToClassName(sx))}>
        {children}
      </div>
    </Component>
  );
}
