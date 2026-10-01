"use client";

import * as React from "react";
import { Stack } from "../../layout/Stack/Stack.js";
import { ButtonBase } from "../../actions/ButtonBase/ButtonBase.js";
import type { MenuButtonProps } from "./MenuButton.type.js";

/** Trigger control for menus — padding matches header `navItem` anchors. */
export function MenuButton({
  children,
  sx,
  ...rest
}: MenuButtonProps) {
  return (
    <Stack
      component={ButtonBase}
      type="button"
      focusRing="dark"
      direction="row"
      align="center"
      gap="xs"
      sx={{
        display: "inlineFlex",
        px: "md",
        py: "xs",
        leading: "none",
        hoverBg: "subtle",
        textTransform: "uppercase",
        cursor: "pointer",
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Stack>
  );
}
