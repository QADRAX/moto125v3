"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { menuPanelVariants } from "./MenuPanel.variants.js";
import type { MenuPanelProps } from "./MenuPanel.type.js";

export function MenuPanel({
  component: Component = "div",
  className,
  classes,
  sx,
  open = false,
  children,
  ...rest
}: MenuPanelProps) {
  return (
    <Component
      tabIndex={-1}
      className={cn(
        menuPanelVariants({ open }),
        sxToClassName(sx),
        classes?.root,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
