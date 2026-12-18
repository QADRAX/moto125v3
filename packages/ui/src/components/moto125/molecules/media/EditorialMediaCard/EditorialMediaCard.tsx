import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { Card } from "../../../../shared/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../shared/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../shared/atoms/surfaces/CardMedia/CardMedia.js";
import { CardContent } from "../../../../shared/atoms/surfaces/CardContent/CardContent.js";
import { MediaCardCopy } from "../MediaCardCopy/MediaCardCopy.js";
import { EDITORIAL_MEDIA_HEIGHT } from "./EditorialMediaCard.constants.js";
import type { EditorialMediaCardProps } from "./EditorialMediaCard.type.js";

/** Article grid tile: image on top, title → meta + type below. */
export function EditorialMediaCard({
  item,
  size = "medium",
  variant = "flat",
}: EditorialMediaCardProps) {
  const isLarge = size === "large";

  return (
    <Card variant={variant} height="full" group>
      <CardActionArea href={item.href} aria-label={item.title}>
        <Stack direction="column" height="full">
          <CardMedia style={{ height: EDITORIAL_MEDIA_HEIGHT[size] }}>
            {item.imageUrl ? (
              <Image
                src={item.imageUrl}
                alt={item.imageAlt ?? item.title}
                loading={isLarge ? "eager" : "lazy"}
                fit="cover"
                fullWidth
                boxHeight="full"
                interactive
              />
            ) : null}
          </CardMedia>

          <CardContent grow={1} p="xs">
            <MediaCardCopy
              item={item}
              tone="editorial"
              titleLevel={3}
              titleAppearance={isLarge ? "cardEmphasisLarge" : "cardEmphasis"}
              badgeWeight="semibold"
            />
          </CardContent>
        </Stack>
      </CardActionArea>
    </Card>
  );
}
