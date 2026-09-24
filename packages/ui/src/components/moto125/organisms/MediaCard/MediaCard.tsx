import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Image } from "../../../generic/atoms/Image/Image.js";
import { Heading } from "../../../generic/atoms/Heading/Heading.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { Badge } from "../../../generic/atoms/Badge/Badge.js";
import { cn } from "../../../../utils/cn.js";
import {
  mediaCardBadgeVariants,
  mediaCardBodyVariants,
  mediaCardImageVariants,
  mediaCardLinkVariants,
  mediaCardMediaWrapVariants,
  mediaCardMetaVariants,
  mediaCardTitleVariants,
  mediaCardVariants,
  mediaHeightBySize,
} from "./MediaCard.util.js";
import type { MediaCardProps } from "./MediaCard.type.js";

export function MediaCard({
  item,
  variant,
  layout = "media",
  size = "medium",
  slots,
  slotProps,
  classes,
  className,
}: MediaCardProps) {
  const Root = slots?.root ?? Box;
  const Link = slots?.link ?? Anchor;
  const Media = slots?.media ?? Image;
  const Title = slots?.title ?? Heading;
  const Meta = slots?.meta ?? Text;
  const BadgeSlot = slots?.badge ?? Badge;
  const mediaSize = size ?? "medium";
  const isLogo = layout === "logo";
  const layoutKey = isLogo ? "logo" : "media";

  return (
    <Root
      component="article"
      {...slotProps?.root}
      className={cn(
        mediaCardVariants({ variant, layout, size: mediaSize }),
        classes?.root,
        className,
        slotProps?.root?.className,
      )}
    >
      <Link
        href={item.href}
        aria-label={item.title}
        {...slotProps?.link}
        className={cn(
          mediaCardLinkVariants(),
          classes?.link,
          slotProps?.link?.className,
        )}
      >
        <Box
          className={mediaCardMediaWrapVariants({ layout: layoutKey })}
          style={isLogo ? undefined : { height: mediaHeightBySize[mediaSize] }}
        >
          {item.imageUrl ? (
            <Media
              src={item.imageUrl}
              alt={item.imageAlt ?? item.title}
              loading={mediaSize === "large" ? "eager" : "lazy"}
              {...slotProps?.media}
              className={cn(
                mediaCardImageVariants({ layout: layoutKey }),
                classes?.media,
                slotProps?.media?.className,
              )}
            />
          ) : isLogo ? (
            <Box variant="mediaPlaceholder" />
          ) : null}
          {item.badgeLabel ? (
            <BadgeSlot
              {...slotProps?.badge}
              className={cn(
                mediaCardBadgeVariants(),
                classes?.badge,
                slotProps?.badge?.className,
              )}
            >
              {item.badgeLabel}
            </BadgeSlot>
          ) : null}
        </Box>

        <Box className={mediaCardBodyVariants({ layout: layoutKey })}>
          {!isLogo && item.meta ? (
            <Meta
              component="p"
              {...slotProps?.meta}
              className={cn(
                mediaCardMetaVariants({ layout: "media" }),
                classes?.meta,
                slotProps?.meta?.className,
              )}
            >
              {item.meta}
            </Meta>
          ) : null}
          <Title
            level={3}
            {...slotProps?.title}
            className={cn(
              mediaCardTitleVariants({ layout: layoutKey, size: mediaSize }),
              classes?.title,
              slotProps?.title?.className,
            )}
          >
            {item.title}
          </Title>
          {isLogo && item.meta ? (
            <Meta
              component="p"
              {...slotProps?.meta}
              className={cn(
                mediaCardMetaVariants({ layout: "logo" }),
                classes?.meta,
                slotProps?.meta?.className,
              )}
            >
              {item.meta}
            </Meta>
          ) : null}
        </Box>
      </Link>
    </Root>
  );
}
