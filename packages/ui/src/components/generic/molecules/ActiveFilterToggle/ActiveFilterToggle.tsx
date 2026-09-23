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
      className={cn("inline-flex items-center gap-2 cursor-pointer select-none", classes?.root, className)}
    >
      <Box
        component="button"
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative w-10 h-6 rounded-full transition-colors",
          checked ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]",
          classes?.track,
        )}
      >
        <Box
          className={cn(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-4",
            classes?.thumb,
          )}
        />
      </Box>
      <Text component="span" className={cn("text-sm", classes?.label)}>
        {label}
      </Text>
    </Box>
  );
}
