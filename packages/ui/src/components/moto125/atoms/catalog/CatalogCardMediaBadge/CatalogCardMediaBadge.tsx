import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { CATALOG_CARD_MEDIA_BADGE_SHELL } from "./CatalogCardMediaBadge.constants.js";
import type { CatalogCardMediaBadgeProps } from "./CatalogCardMediaBadge.type.js";

/**
 * Compact media-corner badge for catalog cards (price, model count, etc.).
 */
export function CatalogCardMediaBadge({
  children,
  placement = "topLeft",
}: CatalogCardMediaBadgeProps) {
  return (
    <Box shell={CATALOG_CARD_MEDIA_BADGE_SHELL[placement]}>
      <Text
        component="span"
        variant="micro"
        tone="white"
        weight="semibold"
        leading="none"
        truncate
        minWidthZero
        display="block"
        title={typeof children === "string" ? children : undefined}
      >
        {children}
      </Text>
    </Box>
  );
}
