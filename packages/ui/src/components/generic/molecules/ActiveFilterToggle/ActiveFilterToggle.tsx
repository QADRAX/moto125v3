"use client";

import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { Text } from "../../atoms/Text/Text.js";
import { cn } from "../../../../utils/cn.js";
import type { ActiveFilterToggleProps } from "./ActiveFilterToggle.type.js";

export function ActiveFilterToggle({
  checked,
  onChange,
  label = "Filtro",
  className,
  classes,
}: ActiveFilterToggleProps) {
  return (
    <Box
      component="label"
      sx={{
        display: "inlineFlex",
        alignItems: "center",
        gap: "sm",
        cursor: "pointer",
        select: "none",
      }}
      className={cn(classes?.root, className)}
    >
      <Box
        component="button"
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        sx={{
          position: "relative",
          rounded: "full",
          transition: "colors",
          bg: checked ? "primary" : "surface2",
          border: "none",
          p: "none",
          cursor: "pointer",
        }}
        style={{ width: 40, height: 24 }}
        className={classes?.track}
      >
        <Box
          sx={{
            position: "absolute",
            rounded: "full",
            bg: "white",
            shadow: "sm",
            transition: "transform",
          }}
          style={{
            top: 2,
            left: 2,
            width: 20,
            height: 20,
            transform: checked ? "translateX(16px)" : undefined,
          }}
          className={classes?.thumb}
        />
      </Box>
      <Text component="span" variant="caption" className={classes?.label}>
        {label}
      </Text>
    </Box>
  );
}
