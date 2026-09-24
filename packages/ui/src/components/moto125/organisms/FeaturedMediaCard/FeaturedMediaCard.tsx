import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { Heading } from "../../../generic/atoms/Heading/Heading.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { cn } from "../../../../utils/cn.js";
import { darkenHoverGradient, featuredPresets } from "./FeaturedMediaCard.util.js";
import type { FeaturedMediaCardProps } from "./FeaturedMediaCard.type.js";

export function FeaturedMediaCard({
  item,
  size = "hero",
  className,
  classes,
}: FeaturedMediaCardProps) {
  const P = featuredPresets[size];
  const TitleTag = size === "hero" ? 2 : 3;

  return (
    <Box
      component="article"
      className={cn(
        "relative w-full overflow-hidden border border-[var(--color-border)]",
        classes?.root,
        className,
      )}
    >
      <Anchor
        href={item.href}
        aria-label={item.title}
        className={cn(
          "group relative block hover-primary focus-primary",
          classes?.link,
        )}
        style={{
          height: P.height,
          maxHeight: P.maxHeight,
          backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: item.imageUrl ? undefined : "#eee",
        }}
      >
        <Box
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-90"
          style={{ background: P.gradient }}
        />
        <Box
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: darkenHoverGradient }}
        />

        <Box
          className={cn(
            "absolute inset-x-0 bottom-0 transform-gpu transition-transform duration-300 group-hover:translate-x-1 sm:group-hover:translate-x-2",
            P.overlayPadding,
          )}
        >
          <Heading
            level={TitleTag}
            className={cn("m-0", P.titleClass, classes?.title)}
          >
            {item.title}
          </Heading>
          {(item.meta || item.badgeLabel) && (
            <Text
              component="p"
              className={cn("mt-1 flex items-center m-0", P.dateClass, classes?.meta)}
            >
              {item.meta}
              {item.badgeLabel ? (
                <Text
                  component="span"
                  className={cn(P.badgeClass, classes?.badge)}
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
