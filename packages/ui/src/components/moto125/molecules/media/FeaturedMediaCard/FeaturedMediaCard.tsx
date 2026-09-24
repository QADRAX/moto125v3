import { CardContent } from "../../../../generic/atoms/surfaces/CardContent/CardContent.js";
import { CardOverlay } from "../../../../generic/atoms/surfaces/CardOverlay/CardOverlay.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { FeaturedMediaCardProps } from "./FeaturedMediaCard.type.js";
import { featuredMediaCardStyles } from "./FeaturedMediaCard.styles.js";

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

  const slot = useSlots(featuredMediaCardStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      link: {
        href: item.href,
        "aria-label": item.title,
        style: {
          height: styles.height,
          maxHeight: styles.maxHeight,
          backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: item.imageUrl ? undefined : "#eee",
        },
      },
      title: {
        level: isHero ? 2 : 3,
        children: item.title,
        sx: {
          m: "none",
          fontWeight: "bold",
          color: "white",
          fontSize: isHero ? "3xl" : "xl",
          leading: "tight",
          textTransform: "uppercase",
          dropShadow: isHero,
        },
      },
      meta:
        item.meta || item.badgeLabel
          ? {
              component: "p" as const,
              variant: "caption" as const,
              sx: {
                mt: "xs",
                mb: "none",
                display: "flex",
                alignItems: "center",
                color: "whiteFaint",
                fontSize: isHero ? "sm" : "xs",
              },
              children: item.meta,
            }
          : undefined,
      badge: item.badgeLabel
        ? {
            children: item.badgeLabel,
            sx: {
              fontWeight: isHero ? "bold" : "semibold",
              ...(isHero ? { mb: "sm" } : {}),
            },
            style: { marginLeft: 8 },
          }
        : undefined,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.link.Component {...slot.link.props}>
        <CardOverlay gradient={styles.gradient} />
        <CardOverlay gradient={darkenHoverGradient} hover />

        <CardContent overlay sx={{ p: isHero ? "md" : "sm" }}>
          <slot.title.Component {...slot.title.props} />
          {(item.meta || item.badgeLabel) && (
            <slot.meta.Component {...slot.meta.props}>
              {item.meta}
              {item.badgeLabel ? (
                <slot.badge.Component {...slot.badge.props} />
              ) : null}
            </slot.meta.Component>
          )}
        </CardContent>
      </slot.link.Component>
    </slot.root.Component>
  );
}
