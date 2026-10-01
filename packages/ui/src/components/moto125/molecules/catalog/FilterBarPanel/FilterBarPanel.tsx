"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { FilterBarPanelProps } from "./FilterBarPanel.type.js";

/** Panel chrome for moto125 catalog filter bars. */
export function FilterBarPanel(props: FilterBarPanelProps) {
  const { children, "aria-label": ariaLabel } = props;

  if (props.embedded) {
    return <Box aria-label={ariaLabel}>{children}</Box>;
  }

  return (
    <Box
      mb="md"
      position="sticky"
      border="default"
      rounded="none"
      bg="surface"
      p="sm"
      shadow="md"
      style={{ top: props.stickyTop, zIndex: 40 }}
      aria-label={ariaLabel}
    >
      {children}
    </Box>
  );
}
