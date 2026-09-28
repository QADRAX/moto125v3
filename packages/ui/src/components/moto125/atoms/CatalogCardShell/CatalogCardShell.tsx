import { Card } from "../../../generic/atoms/surfaces/Card/Card.js";
import type { CatalogCardShellProps } from "./CatalogCardShell.type.js";

/**
 * Shared moto125 catalog tile shell: outlined, square, surface, group hover.
 */
export function CatalogCardShell({ children, className }: CatalogCardShellProps) {
  return (
    <Card
      variant="outlined"
      group
      rounded="none"
      height="full"
      sx={{ bg: "surface" }}
      className={className}
    >
      {children}
    </Card>
  );
}
