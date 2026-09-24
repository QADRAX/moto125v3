import { Box } from "../../../generic/atoms/layout/Box/Box.js";
import { MotoMediaCard } from "../../molecules/media/MotoMediaCard/MotoMediaCard.js";
import type { MotoMediaGridItemProps } from "./MotoMediaGridItem.type.js";

/** Grid tile wrapping {@link MotoMediaCard} with moto125 hover scale. */
export function MotoMediaGridItem({ moto }: MotoMediaGridItemProps) {
  return (
    <Box mx="auto" maxWidth="sm" width="full" hoverScale="subtle">
      <MotoMediaCard moto={moto} />
    </Box>
  );
}
