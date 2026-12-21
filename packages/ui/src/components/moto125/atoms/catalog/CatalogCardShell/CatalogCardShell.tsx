import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Card } from "../../../../shared/atoms/surfaces/Card/Card.js";
import type { CatalogCardShellProps } from "./CatalogCardShell.type.js";

/**
 * Shared moto125 catalog tile shell: outlined, square, surface. The card link
 * is the hover group, so hovering the links at its foot does not light it.
 * `@container` enables dense-grid type scaling on titles/badges.
 */
export function CatalogCardShell({ children }: CatalogCardShellProps) {
  return (
    <Box shell="catalogCard" height="full" width="full" minWidthZero>
      <Card variant="outlined" rounded="none" height="full" bg="surface">
        {children}
      </Card>
    </Box>
  );
}
