import { Card } from "../../../../shared/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../shared/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardContent } from "../../../../shared/atoms/surfaces/CardContent/CardContent.js";
import { CardOverlay } from "../../../../shared/atoms/surfaces/CardOverlay/CardOverlay.js";
import { MediaCardCopy } from "../MediaCardCopy/MediaCardCopy.js";
import {
  FEATURED_HOVER_GRADIENT,
  FEATURED_SIZE_STYLES,
} from "./FeaturedMediaCard.constants.js";
import type { FeaturedMediaCardProps } from "./FeaturedMediaCard.type.js";

/** Home hero / rail tile: background image with overlay copy. */
export function FeaturedMediaCard({
  item,
  size = "hero",
}: FeaturedMediaCardProps) {
  const styles = FEATURED_SIZE_STYLES[size];
  const isHero = size === "hero" || size === "lead";

  return (
    <Card variant="flat" group>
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
        <CardOverlay gradient={FEATURED_HOVER_GRADIENT} hover />

        <CardContent overlay p={isHero ? "md" : "sm"}>
          <MediaCardCopy
            item={item}
            tone="featured"
            titleLevel={isHero ? 2 : 3}
            titleAppearance={isHero ? "hero" : "heroCompact"}
            badgeWeight={isHero ? "bold" : "semibold"}
            badgeMb={isHero ? "sm" : undefined}
          />
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
