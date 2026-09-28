import { Box } from "../../../generic/atoms/layout/Box/Box.js";
import { MotoMediaCard } from "../../molecules/media/MotoMediaCard/MotoMediaCard.js";
import type { MotoMediaGridItemProps } from "./MotoMediaGridItem.type.js";

/** Grid tile wrapping {@link MotoMediaCard} with moto125 hover lift. */
export function MotoMediaGridItem({ moto, hrefQuery }: MotoMediaGridItemProps) {
  return (
    <Box width="full" height="full" hoverScale="subtle">
      <MotoMediaCard moto={moto} hrefQuery={hrefQuery} />
    </Box>
  );
}
