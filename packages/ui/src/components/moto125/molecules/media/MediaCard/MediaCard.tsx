import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { CardMedia } from "../../../../generic/atoms/surfaces/CardMedia/CardMedia.js";
import { CardContent } from "../../../../generic/atoms/surfaces/CardContent/CardContent.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { MediaCardProps } from "./MediaCard.type.js";
import { mediaCardStyles } from "./MediaCard.styles.js";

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
  slots,
  slotProps,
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

  const slot = useSlots(mediaCardStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      root: {
        variant: cardVariant,
        sx: {
          display: "flex",
          flexDirection: "column",
          height: "full",
          group: true,
          ...(isLogo ? { rounded: "lg" as const } : {}),
        },
      },
      link: {
        href: item.href,
        "aria-label": item.title,
      },
      media: {
        src: item.imageUrl ?? "",
        alt: item.imageAlt ?? item.title,
        loading: mediaSize === "large" ? ("eager" as const) : ("lazy" as const),
        fit: isLogo ? ("contain" as const) : ("cover" as const),
        fullWidth: !isLogo,
        sx: isLogo
          ? { height: "auto", hoverScale: "subtle" }
          : {
              height: "full",
              hoverScale: "subtle",
              transition: "transform",
            },
        style: isLogo ? { maxHeight: "70%" } : undefined,
      },
      badge: item.badgeLabel ? { children: item.badgeLabel } : undefined,
      meta: item.meta ? { children: item.meta } : undefined,
      title: { children: item.title },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.link.Component {...slot.link.props}>
        <CardMedia
          sx={{
            bg: "placeholder",
            ...(isLogo
              ? {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }
              : {}),
          }}
          style={
            isLogo ? { height: 128 } : { height: mediaHeightBySize[mediaSize] }
          }
        >
          {item.imageUrl ? (
            <slot.media.Component {...slot.media.props} />
          ) : isLogo ? (
            <Box sx={{ height: "md", width: "sm", bg: "placeholder" }} />
          ) : null}
          {item.badgeLabel ? (
            <slot.badge.Component
              {...slot.badge.props}
              style={{ top: 8, left: 8, ...slot.badge.props.style }}
            />
          ) : null}
        </CardMedia>

        <CardContent
          sx={
            isLogo
              ? { p: "md", textAlign: "center" }
              : { p: "xs", display: "flex", flexDirection: "column", flex: 1 }
          }
        >
          {!isLogo && item.meta ? (
            <slot.meta.Component
              {...slot.meta.props}
              component="p"
              variant="caption"
              sx={{ m: "none", fontSize: "xs", color: "muted" }}
            />
          ) : null}
          <slot.title.Component
            {...slot.title.props}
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
          />
          {isLogo && item.meta ? (
            <slot.meta.Component
              {...slot.meta.props}
              component="p"
              variant="caption"
              sx={{ mt: "xs", fontSize: "sm", opacity: "muted" }}
            />
          ) : null}
        </CardContent>
      </slot.link.Component>
    </slot.root.Component>
  );
}
