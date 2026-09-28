import { Box } from "../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../generic/atoms/typography/Text/Text.js";
import { cn } from "../../../../utils/cn.js";
import type { CatalogCardMediaBadgeProps } from "./CatalogCardMediaBadge.type.js";

const placementClass = {
  topLeft: "left-2 top-2",
  topRight: "right-2 top-2",
} as const;

/**
 * Compact media-corner badge for catalog cards (price, model count, etc.).
 */
export function CatalogCardMediaBadge({
  children,
  placement = "topLeft",
  className,
}: CatalogCardMediaBadgeProps) {
  return (
    <Box
      position="absolute"
      className={cn(
        "z-10 max-w-[min(90%,11rem)] bg-black/55 px-1.5 py-0.5",
        placementClass[placement],
        className,
      )}
    >
      <Text
        component="span"
        weight="semibold"
        leading="none"
        className="block truncate font-heading text-sm tracking-[var(--tracking-wide-1)] text-white sm:text-base"
      >
        {children}
      </Text>
    </Box>
  );
}
