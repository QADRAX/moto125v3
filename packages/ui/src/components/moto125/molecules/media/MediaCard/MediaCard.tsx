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
  className,
  sx,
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

  return (
    <Card
      variant={cardVariant}
      className={className}
      sx={{
        height: "full",
        group: true,
        ...(isLogo ? { rounded: "lg" } : {}),
        ...sx,
      }}
    >
      <CardActionArea
        href={item.href}
        aria-label={item.title}
        sx={{ height: "full" }}
      >
        <Stack direction="column" sx={{ height: "full" }}>
          <CardMedia
            sx={{ bg: "placeholder" }}
            style={
              isLogo ? { height: 128 } : { height: mediaHeightBySize[mediaSize] }
            }
          >
            {isLogo ? (
              <Stack
                direction="row"
                align="center"
                justify="center"
                sx={{ height: "full", width: "full" }}
              >
                {item.imageUrl ? (
                  <Image
                src={item.imageUrl}
                alt={item.imageAlt ?? item.title}
                loading={mediaSize === "large" ? "eager" : "lazy"}
                fit={isLogo ? "contain" : "cover"}
                fullWidth={!isLogo}
                sx={
                  isLogo
                    ? { height: "auto", hoverScale: "subtle" }
                    : {
                        height: "full",
                        hoverScale: "subtle",
                        transition: "transform",
                      }
                }
                style={isLogo ? { maxHeight: "70%" } : undefined}
                  />
                ) : (
                  <Box sx={{ height: "sm", bg: "placeholder" }} />
                )}
              </Stack>
            ) : item.imageUrl ? (
              <Image
                src={item.imageUrl}
                alt={item.imageAlt ?? item.title}
                loading={mediaSize === "large" ? "eager" : "lazy"}
                fit="cover"
                fullWidth
                sx={{
                  height: "full",
                  hoverScale: "subtle",
                  transition: "transform",
                }}
              />
            ) : null}
            {item.badgeLabel ? (
              <Badge sx={{ position: "absolute" }} style={{ top: 8, left: 8 }}>
                {item.badgeLabel}
              </Badge>
            ) : null}
          </CardMedia>

          <CardContent
            sx={
              isLogo
                ? { p: "md", textAlign: "center" }
                : { p: "xs", flex: 1 }
            }
          >
            <Stack direction="column" gap="xs" sx={{ flex: 1 }}>
              {!isLogo && item.meta ? (
                <Text
                  component="p"
                  variant="caption"
                  sx={{ m: "none", fontSize: "xs", color: "muted" }}
                >
                  {item.meta}
                </Text>
              ) : null}
              <Heading
                level={3}
                sx={
                  isLogo
                    ? {
                        m: "none",
                        fontSize: "base",
                        fontWeight: "semibold",
                        tracking: "normal",
                      }
                    : {
                        mt: "xs",
                        mb: "sm",
                        fontWeight: "bold",
                        textTransform: "uppercase",
                        leading: "tight",
                        fontSize: mediaSize === "large" ? "2xl" : "lg",
                        transition: "colors",
                        color: "heading",
                      }
                }
              >
                {item.title}
              </Heading>
              {isLogo && item.meta ? (
                <Text
                  component="p"
                  variant="caption"
                  sx={{ mt: "xs", fontSize: "sm", opacity: "muted" }}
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
