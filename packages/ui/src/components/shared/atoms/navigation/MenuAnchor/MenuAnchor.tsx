"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { MenuAnchorProps } from "./MenuAnchor.type.js";

/** Relative anchor for a dropdown menu or popover. */
export function MenuAnchor({
  component: Component = "div",
  sx,
  children,
  ...rest
}: MenuAnchorProps) {
  return (
    <Component
      className={cn(
        sxToClassName({
          position: "relative",
          display: "inlineBlock",
          ...sx,
        }),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
