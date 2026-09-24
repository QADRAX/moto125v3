"use client";

import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import { Text } from "../../typography/Text/Text.js";
import type { MenuItemTextProps } from "./MenuItemText.type.js";

/** Non-interactive placeholder row inside a MenuList. */
export function MenuItemText({ children, className }: MenuItemTextProps) {
  return (
    <Box
      component="li"
      className={className}
      sx={{
        px: "sm",
        py: "sm",
        fontSize: "sm",
        fontWeight: "normal",
        textTransform: "normalCase",
        color: "muted",
      }}
    >
      <Text component="span" variant="caption">
        {children}
      </Text>
    </Box>
  );
}
