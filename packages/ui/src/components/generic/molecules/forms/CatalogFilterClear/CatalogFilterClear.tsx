"use client";

import { Button } from "../../../atoms/actions/Button/Button.js";
import type { CatalogFilterClearProps } from "./CatalogFilterClear.type.js";

/** Full-width clear-filters control for the overlay panel. */
export function CatalogFilterClear({
  children,
  ...rest
}: CatalogFilterClearProps) {
  return (
    <Button
      variant="outlined"
      color="default"
      size="small"
      fontWeight="medium"
      textTransform="normalCase"
      rounded="none"
      sx={{ width: "full", height: "xs" }}
      {...rest}
    >
      {children}
    </Button>
  );
}
