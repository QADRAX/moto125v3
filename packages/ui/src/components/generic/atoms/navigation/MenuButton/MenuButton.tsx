"use client";

import * as React from "react";
import { ButtonBase } from "../../actions/ButtonBase/ButtonBase.js";
import type { MenuButtonProps } from "./MenuButton.type.js";

/** Trigger control for menus (inherits surrounding typography). */
export function MenuButton({
  children,
  className,
  sx,
  ...rest
}: MenuButtonProps) {
  return (
    <ButtonBase
      type="button"
      focusRing="dark"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "xs",
        px: "sm",
        py: "xs",
        leading: "none",
        hoverBg: "subtle",
        textTransform: "uppercase",
        ...sx,
      }}
      className={className}
      {...rest}
    >
      {children}
    </ButtonBase>
  );
}
