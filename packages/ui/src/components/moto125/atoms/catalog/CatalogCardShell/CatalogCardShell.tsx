import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import type { CatalogCardShellProps } from "./CatalogCardShell.type.js";

/**
 * Shared moto125 catalog tile shell: outlined, square, surface, group hover.
 * `@container` enables dense-grid type scaling on titles/badges.
 */
export function CatalogCardShell({ children }: CatalogCardShellProps) {
  return (
    <Box shell="catalogCard" height="full" width="full" minWidthZero>
      <Card variant="outlined" group rounded="none" height="full" bg="surface">
        {children}
      </Card>
    </Box>
  );
}
