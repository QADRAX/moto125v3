import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Image } from "../../../generic/atoms/Image/Image.js";
import { Heading } from "../../../generic/atoms/Heading/Heading.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { Badge } from "../../../generic/atoms/Badge/Badge.js";
import { cn } from "../../../../utils/cn.js";
import { mediaCardVariants, mediaHeightBySize } from "./MediaCard.util.js";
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
          "flex flex-col h-full no-underline text-inherit",
          classes?.link,
          slotProps?.link?.className,
        )}
      >
        <Box
          className={cn(
            "relative w-full overflow-hidden",
            isLogo
              ? "flex h-32 items-center justify-center bg-neutral-100"
              : "bg-[#eee]",
          )}
          style={isLogo ? undefined : { height: mediaHeightBySize[mediaSize] }}
        >
          {item.imageUrl ? (
            <Media
              src={item.imageUrl}
              alt={item.imageAlt ?? item.title}
              loading={mediaSize === "large" ? "eager" : "lazy"}
              {...slotProps?.media}
              className={cn(
                isLogo
                  ? "max-h-[70%] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.05]"
                  : "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]",
                classes?.media,
                slotProps?.media?.className,
              )}
            />
          ) : isLogo ? (
            <Box className="h-16 w-24 bg-neutral-200" />
          ) : null}
          {item.badgeLabel ? (
            <BadgeSlot
              {...slotProps?.badge}
              className={cn(
                "absolute top-2 left-2",
                classes?.badge,
                slotProps?.badge?.className,
              )}
            >
              {item.badgeLabel}
            </BadgeSlot>
          ) : null}
        </Box>

        <Box className={cn(isLogo ? "p-4 text-center" : "p-1 flex flex-col flex-1")}>
          {!isLogo && item.meta ? (
            <Meta
              component="p"
              {...slotProps?.meta}
              className={cn(
                "m-0 text-xs text-[#666]",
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
              isLogo
                ? "m-0 text-base font-semibold tracking-tight"
                : cn(
                    "mt-1 mb-2 font-heading font-bold uppercase leading-tight line-clamp-2",
                    mediaSize === "large" ? "text-2xl" : "text-lg",
                    "group-hover:text-[var(--color-primary)] transition-colors",
                  ),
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
                "mt-1 text-sm opacity-70 line-clamp-2",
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
