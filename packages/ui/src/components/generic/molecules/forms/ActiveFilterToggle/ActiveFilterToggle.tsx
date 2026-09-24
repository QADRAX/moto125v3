"use client";

import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Switch } from "../../../atoms/forms/Switch/Switch.js";
import { cn } from "../../../../../utils/cn.js";
import type { ActiveFilterToggleProps } from "./ActiveFilterToggle.type.js";

/**
 * Labeled filter switch — composes {@link Switch} + caption text.
 */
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
      <Switch
        checked={checked}
        onChange={onChange}
        className={classes?.track}
        classes={{ thumb: classes?.thumb }}
      />
      <Text component="span" variant="caption" className={classes?.label}>
        {label}
      </Text>
    </Box>
  );
}
