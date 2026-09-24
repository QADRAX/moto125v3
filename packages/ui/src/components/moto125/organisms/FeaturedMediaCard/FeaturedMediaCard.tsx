import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { Heading } from "../../../generic/atoms/Heading/Heading.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { cn } from "../../../../utils/cn.js";
import {
  darkenHoverGradient,
  featuredMediaCardBadgeVariants,
  featuredMediaCardCaptionVariants,
  featuredMediaCardLinkVariants,
  featuredMediaCardMetaVariants,
  featuredMediaCardTitleVariants,
  featuredSizeStyles,
} from "./FeaturedMediaCard.util.js";
import type { FeaturedMediaCardProps } from "./FeaturedMediaCard.type.js";

export function FeaturedMediaCard({
  item,
  size = "hero",
  className,
  classes,
}: FeaturedMediaCardProps) {
  const styles = featuredSizeStyles[size];
  const TitleTag = size === "hero" ? 2 : 3;

  return (
    <Box
      component="article"
      variant="featuredRoot"
      className={cn(classes?.root, className)}
    >
      <Anchor
        href={item.href}
        aria-label={item.title}
        className={cn(featuredMediaCardLinkVariants(), classes?.link)}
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
        <Box
          aria-hidden
          variant="heroOverlay"
          style={{ background: styles.gradient }}
        />
        <Box
          aria-hidden
          variant="heroOverlayHover"
          style={{ background: darkenHoverGradient }}
        />

        <Box className={featuredMediaCardCaptionVariants({ size })}>
          <Heading
            level={TitleTag}
            className={cn(
              featuredMediaCardTitleVariants({ size }),
              classes?.title,
            )}
          >
            {item.title}
          </Heading>
          {(item.meta || item.badgeLabel) && (
            <Text
              component="p"
              className={cn(
                featuredMediaCardMetaVariants({ size }),
                classes?.meta,
              )}
            >
              {item.meta}
              {item.badgeLabel ? (
                <Text
                  component="span"
                  className={cn(
                    featuredMediaCardBadgeVariants({ size }),
                    classes?.badge,
                  )}
                >
                  {item.badgeLabel}
                </Text>
              ) : null}
            </Text>
          )}
        </Box>
      </Anchor>
    </Box>
  );
}
