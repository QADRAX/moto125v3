import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { MotoMediaCard } from "../MotoMediaCard/MotoMediaCard.js";
import type { MotoMediaGridItemProps } from "./MotoMediaGridItem.type.js";

/** Grid tile wrapping {@link MotoMediaCard} with moto125 hover lift. */
export function MotoMediaGridItem({
  moto,
  hrefQuery,
  hideBrand,
  stamp,
}: MotoMediaGridItemProps) {
  return (
    <Box width="full" height="full" hoverScale="subtle">
      <MotoMediaCard
        moto={moto}
        hrefQuery={hrefQuery}
        hideBrand={hideBrand}
        stamp={stamp}
      />
    </Box>
  );
}
