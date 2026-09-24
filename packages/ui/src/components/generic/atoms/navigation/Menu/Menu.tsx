"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { MenuProps } from "./Menu.type.js";

/** Relative anchor for a dropdown menu. */
export function Menu({
  component: Component = "div",
  className,
  sx,
  children,
  ...rest
}: MenuProps) {
  return (
    <Component
      className={cn(
        sxToClassName({
          position: "relative",
          display: "inlineBlock",
          ...sx,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
