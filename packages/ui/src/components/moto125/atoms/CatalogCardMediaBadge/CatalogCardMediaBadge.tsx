import { Box } from "../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../generic/atoms/typography/Text/Text.js";
import type { CatalogCardMediaBadgeProps } from "./CatalogCardMediaBadge.type.js";

const placementShell = {
  topLeft: "catalogMediaBadgeTopLeft",
  topRight: "catalogMediaBadgeTopRight",
} as const;

/**
 * Compact media-corner badge for catalog cards (price, model count, etc.).
 */
export function CatalogCardMediaBadge({
  children,
  placement = "topLeft",
}: CatalogCardMediaBadgeProps) {
  return (
    <Box shell={placementShell[placement]}>
      <Text
        component="span"
        variant="micro"
        tone="white"
        weight="semibold"
        leading="none"
        truncate
        display="block"
      >
        {children}
      </Text>
    </Box>
  );
}
