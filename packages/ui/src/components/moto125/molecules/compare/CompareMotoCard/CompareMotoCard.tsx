import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { CardMedia } from "../../../../shared/atoms/surfaces/CardMedia/CardMedia.js";
import { CardActionArea } from "../../../../shared/atoms/surfaces/CardActionArea/CardActionArea.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { CompareMotoCardProps } from "./CompareMotoCard.type.js";

/** Pickable moto: photo, name and price, without a frame of its own. */
export function CompareMotoCard({
  moto,
  href,
  onSelect,
  labels,
  Link,
}: CompareMotoCardProps) {
  return (
    <CardActionArea
      component={Link as unknown as "a"}
      href={href}
      onClick={onSelect}
    >
      <Box overflow="hidden" rounded="md">
        <CardMedia aspectRatio="video">
          <Image
            src={moto.photo}
            alt=""
            fit="cover"
            fullWidth
            boxHeight="full"
            interactive
          />
        </CardMedia>
      </Box>
      <Stack gap="none" pt="xs">
        <Text component="span" variant="columnName">
          {compareMotoName(moto)}
        </Text>
        <Text component="span" variant="caption">
          {moto.price ? formatMotoPrice(moto.price) : labels.noPrice}
          {moto.test ? (
            <Text component="span" variant="caption" tone="primary">
              {" · "}
              {labels.tested}
            </Text>
          ) : null}
        </Text>
      </Stack>
    </CardActionArea>
  );
}
