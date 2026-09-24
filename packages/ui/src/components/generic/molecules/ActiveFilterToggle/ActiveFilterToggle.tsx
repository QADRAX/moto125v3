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
      variant="filterRoot"
      className={cn(classes?.root, className)}
    >
      <Box
        component="button"
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        variant="switchTrack"
        className={classes?.track}
      >
        <Box
          variant={checked ? "switchThumbOn" : "switchThumb"}
          className={classes?.thumb}
        />
      </Box>
      <Text component="span" variant="filterLabel" className={classes?.label}>
        {label}
      </Text>
    </Box>
  );
}
