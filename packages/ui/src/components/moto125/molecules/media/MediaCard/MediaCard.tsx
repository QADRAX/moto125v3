import * as React from "react";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../generic/atoms/surfaces/CardMedia/CardMedia.js";
import { CardContent } from "../../../../generic/atoms/surfaces/CardContent/CardContent.js";
import type { MediaCardProps } from "./MediaCard.type.js";

const mediaHeightBySize = {
  small: "clamp(140px, 18vw, 200px)",
  medium: "clamp(160px, 22vw, 240px)",
  large: "clamp(220px, 34vw, 360px)",
} as const;

export function MediaCard({
  item,
  variant = "flat",
  layout = "media",
  size = "medium",
}: MediaCardProps) {
  const mediaSize = size ?? "medium";
  const isLogo = layout === "logo";
  const cardVariant = isLogo
    ? "elevation"
    : variant === "outlined"
      ? "outlined"
      : variant === "elevation"
        ? "elevation"
        : "flat";

  const titleAppearance = isLogo
    ? "cardLogoTitle"
    : mediaSize === "large"
      ? "cardEmphasisLarge"
      : "cardEmphasis";

  return (
    <Card
      variant={cardVariant}
      height="full"
      group
      rounded={isLogo ? "lg" : undefined}
    >
      <CardActionArea href={item.href} aria-label={item.title}>
        <Stack direction="column" height="full">
          <CardMedia
            bg="placeholder"
            style={
              isLogo ? { height: 128 } : { height: mediaHeightBySize[mediaSize] }
            }
          >
            {isLogo ? (
              <Stack
                direction="row"
                align="center"
                justify="center"
                height="full"
                width="full"
              >
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt ?? item.title}
                    loading={mediaSize === "large" ? "eager" : "lazy"}
                    fit="contain"
                    boxMaxHeight="70pct"
                    interactive
                  />
                ) : (
                  <Box aria-hidden height="sm" bg="placeholder" width="full" />
                )}
              </Stack>
            ) : item.imageUrl ? (
              <Image
                src={item.imageUrl}
                alt={item.imageAlt ?? item.title}
                loading={mediaSize === "large" ? "eager" : "lazy"}
                fit="cover"
                fullWidth
                boxHeight="full"
                interactive
              />
            ) : null}
            {item.badgeLabel ? (
              <Badge variant="overlayChip" position="absolute" top="3" left="3">
                {item.badgeLabel}
              </Badge>
            ) : null}
          </CardMedia>

          <CardContent
            grow={1}
            p={isLogo ? "md" : "xs"}
            textAlign={isLogo ? "center" : undefined}
          >
            <Stack direction="column" gap="xs" grow>
              {!isLogo && item.meta ? (
                <Text component="p" variant="meta" mb="none">
                  {item.meta}
                </Text>
              ) : null}
              <Heading level={3} appearance={titleAppearance}>
                {item.title}
              </Heading>
              {isLogo && item.meta ? (
                <Text
                  component="p"
                  variant="caption"
                  mt="xs"
                  mb="none"
                  opacity="muted"
                >
                  {item.meta}
                </Text>
              ) : null}
            </Stack>
          </CardContent>
        </Stack>
      </CardActionArea>
    </Card>
  );
}
