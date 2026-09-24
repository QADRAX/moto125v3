"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { MenuListProps } from "./MenuList.type.js";

/** Vertical list container for menu items inside a panel. */
export function MenuList({
  component: Component = "ul",
  className,
  sx,
  children,
  ...rest
}: MenuListProps) {
  return (
    <Component
      className={cn(
        sxToClassName({
          maxHeight: "sm",
          overflow: "auto",
          m: "none",
          p: "none",
          listStyle: "none",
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
