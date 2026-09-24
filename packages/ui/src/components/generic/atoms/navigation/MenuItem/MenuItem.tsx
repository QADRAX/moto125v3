"use client";

import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { cn } from "../../../../../utils/cn.js";
import type { MenuItemProps } from "./MenuItem.type.js";

/** Navigable menu row rendered with the app link component. */
export function MenuItem({
  href,
  children,
  className,
  classes,
  sx,
}: MenuItemProps) {
  const { Link } = useUi();
  return (
    <Box
      component={Link}
      href={href}
      className={cn(classes?.root, className)}
      sx={{
        display: "block",
        px: "sm",
        py: "sm",
        hoverBg: "subtle",
        transition: "colors",
        noUnderline: true,
        color: "inherit",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
