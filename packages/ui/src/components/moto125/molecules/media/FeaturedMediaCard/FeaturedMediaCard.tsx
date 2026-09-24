import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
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
  slots,
  slotProps,
  className,
  sx,
}: FeaturedMediaCardProps) {
  const styles = sizeStyles[size];
  const isHero = size === "hero";
  const Root = slots?.root ?? Card;
  const Link = slots?.link ?? CardActionArea;
  const Title = slots?.title ?? Heading;
  const Meta = slots?.meta ?? Text;
  const BadgeSlot = slots?.badge ?? Badge;

  return (
    <Root
      variant="outlined"
      sx={sx}
      {...slotProps?.root}
      className={cn(className, slotProps?.root?.className)}
    >
      <Link
        href={item.href}
        aria-label={item.title}
        {...slotProps?.link}
        className={slotProps?.link?.className}
        style={{
          height: styles.height,
          maxHeight: styles.maxHeight,
          backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: item.imageUrl ? undefined : "#eee",
          ...slotProps?.link?.style,
        }}
      >
        <CardOverlay gradient={styles.gradient} />
        <CardOverlay gradient={darkenHoverGradient} hover />

        <CardContent overlay sx={{ p: isHero ? "md" : "sm" }}>
          <Title
            level={isHero ? 2 : 3}
            sx={{
              m: "none",
              fontWeight: "bold",
              color: "white",
              fontSize: isHero ? "hero" : "xl",
              leading: "tight",
              textTransform: "uppercase",
              dropShadow: isHero,
            }}
            {...slotProps?.title}
            className={slotProps?.title?.className}
          >
            {item.title}
          </Title>
          {(item.meta || item.badgeLabel) && (
            <Meta
              component="p"
              variant="caption"
              sx={{
                mt: "xs",
                mb: "none",
                display: "flex",
                alignItems: "center",
                color: "whiteFaint",
                fontSize: isHero ? "sm" : "xs",
              }}
              {...slotProps?.meta}
              className={slotProps?.meta?.className}
            >
              {item.meta}
              {item.badgeLabel ? (
                <BadgeSlot
                  sx={{
                    fontWeight: isHero ? "bold" : "semibold",
                    ...(isHero ? { mb: "sm" } : {}),
                  }}
                  style={{ marginLeft: 8 }}
                  {...slotProps?.badge}
                  className={slotProps?.badge?.className}
                >
                  {item.badgeLabel}
                </BadgeSlot>
              ) : null}
            </Meta>
          )}
        </CardContent>
      </Link>
    </Root>
  );
}
