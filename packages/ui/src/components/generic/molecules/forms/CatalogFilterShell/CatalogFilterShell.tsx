import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import type { CatalogFilterShellProps } from "./CatalogFilterShell.type.js";

const DEFAULT_STICKY_TOP = "var(--moto125-header-offset, 3.5rem)";

/** Elevated sticky shell for standalone catalog filter bars. */
export function CatalogFilterShell({
  children,
  embedded = false,
  stickyTop = DEFAULT_STICKY_TOP,
  "aria-label": ariaLabel,
}: CatalogFilterShellProps) {
  if (embedded) {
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
      style={{ top: stickyTop, zIndex: 40 }}
      aria-label={ariaLabel}
    >
      {children}
    </Box>
  );
}
