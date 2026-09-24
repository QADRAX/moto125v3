import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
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
  slots,
  slotProps,
  classes,
  className,
}: MediaCardProps) {
  const Root = slots?.root ?? Card;
  const Link = slots?.link ?? CardActionArea;
  const mediaSize = size ?? "medium";
  const isLogo = layout === "logo";
  const cardVariant =
    isLogo ? "elevation" : variant === "outlined" ? "outlined" : variant === "elevation" ? "elevation" : "flat";

  return (
    <Root
      variant={cardVariant}
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "full",
        group: true,
        ...(isLogo ? { rounded: "lg" } : {}),
      }}
      {...slotProps?.root}
      className={cn(classes?.root, className, slotProps?.root?.className)}
    >
      <Link
        href={item.href}
        aria-label={item.title}
        sx={{ display: "flex", flexDirection: "column", height: "full" }}
        {...slotProps?.link}
        className={cn(classes?.link, slotProps?.link?.className)}
      >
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
              {...slotProps?.media}
              className={cn(classes?.media, slotProps?.media?.className)}
            />
          ) : isLogo ? (
            <Box sx={{ height: "placeholder", bg: "placeholder" }} />
          ) : null}
          {item.badgeLabel ? (
            <Badge
              sx={{ position: "absolute" }}
              style={{ top: 8, left: 8 }}
              {...slotProps?.badge}
              className={cn(classes?.badge, slotProps?.badge?.className)}
            >
              {item.badgeLabel}
            </Badge>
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
            <Text
              component="p"
              variant="caption"
              sx={{ m: "none", fontSize: "xs", color: "muted" }}
              {...slotProps?.meta}
              className={cn(classes?.meta, slotProps?.meta?.className)}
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
                    fontSize:
                      mediaSize === "large" ? "2xl" : "lg",
                    transition: "colors",
                    color: "heading",
                  }
            }
            {...slotProps?.title}
            className={cn(classes?.title, slotProps?.title?.className)}
          >
            {item.title}
          </Heading>
          {isLogo && item.meta ? (
            <Text
              component="p"
              variant="caption"
              sx={{ mt: "xs", fontSize: "sm", opacity: "muted" }}
              {...slotProps?.meta}
              className={cn(classes?.meta, slotProps?.meta?.className)}
            >
              {item.meta}
            </Text>
          ) : null}
        </CardContent>
      </Link>
    </Root>
  );
}
