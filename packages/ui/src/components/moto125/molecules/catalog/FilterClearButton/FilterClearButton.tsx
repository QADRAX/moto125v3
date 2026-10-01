"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { FilterClearButtonProps } from "./FilterClearButton.type.js";

/** Full-width clear control for filter panels. */
export function FilterClearButton({
  children,
  ...rest
}: FilterClearButtonProps) {
  return (
    <Box width="full" height="xs">
      <Button
        variant="outlined"
        color="default"
        size="small"
        fontWeight="medium"
        textTransform="normalCase"
        rounded="none"
        style={{ width: "100%", height: "100%" }}
        {...rest}
      >
        {children}
      </Button>
    </Box>
  );
}
