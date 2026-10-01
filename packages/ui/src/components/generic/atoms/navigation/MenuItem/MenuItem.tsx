"use client";

import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import { cn } from "../../../../../utils/cn.js";
import { menuItemVariants } from "./MenuItem.variants.js";
import type { MenuItemProps } from "./MenuItem.type.js";

/** Navigable / selectable menu row — pass `component` for app Link (default `<a>` with href, else `<button>`). */
export function MenuItem({
  href,
  children,
  sx,
  component,
  selected = false,
  density = "comfortable",
  disabled = false,
  role,
  type = "button",
  onClick,
  ...rest
}: MenuItemProps) {
  const Component = component ?? (href != null ? "a" : "button");
  const isButton = Component === "button";

  return (
    <Box
      component={Component}
      href={href}
      type={isButton ? type : undefined}
      role={role}
      disabled={isButton ? disabled : undefined}
      aria-disabled={!isButton && disabled ? true : undefined}
      onClick={onClick}
      className={cn(menuItemVariants({ selected, density, disabled }))}
      sx={{
        display: "block",
        width: "full",
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
