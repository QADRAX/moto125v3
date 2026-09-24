import * as React from "react";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardContent } from "../../../../generic/atoms/surfaces/CardContent/CardContent.js";
import { CardOverlay } from "../../../../generic/atoms/surfaces/CardOverlay/CardOverlay.js";
import type { FeaturedMediaCardProps } from "./FeaturedMediaCard.type.js";

const sizeStyles = {
  hero: {
    height: "clamp(260px, 45vw, 600px)",
    maxHeight: "70vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
  },
  small: {
    height: "clamp(200px, 32vw, 360px)",
    maxHeight: "45vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.80) 100%)",
  },
} as const;

const darkenHoverGradient =
  "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.45) 100%)";

export function FeaturedMediaCard({
  item,
  size = "hero",
}: FeaturedMediaCardProps) {
  const styles = sizeStyles[size];
  const isHero = size === "hero";

  return (
    <Card variant="outlined">
      <CardActionArea
        href={item.href}
        aria-label={item.title}
        style={{
          height: styles.height,
          maxHeight: styles.maxHeight,
          backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: item.imageUrl ? undefined : "#eee",
        }}
      >
        <CardOverlay gradient={styles.gradient} />
        <CardOverlay gradient={darkenHoverGradient} hover />

        <CardContent overlay p={isHero ? "md" : "sm"}>
          <Heading
            level={isHero ? 2 : 3}
            appearance={isHero ? "hero" : "heroCompact"}
          >
            {item.title}
          </Heading>
          {(item.meta || item.badgeLabel) && (
            <Stack direction="row" align="center" gap="xs" mt="xs">
              {item.meta ? (
                <Text
                  component="p"
                  variant="caption"
                  tone="whiteMuted"
                  mb="none"
                >
                  {item.meta}
                </Text>
              ) : null}
              {item.badgeLabel ? (
                <Badge
                  ml={item.meta ? "sm" : undefined}
                  weight={isHero ? "bold" : "semibold"}
                  mb={isHero ? "sm" : undefined}
                >
                  {item.badgeLabel}
                </Badge>
              ) : null}
            </Stack>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
