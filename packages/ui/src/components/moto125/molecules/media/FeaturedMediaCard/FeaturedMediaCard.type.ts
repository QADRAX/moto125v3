import type * as React from "react";
import type { CardProps } from "../../../../generic/atoms/surfaces/Card/Card.type.js";
import type { AnchorProps } from "../../../../generic/atoms/actions/Anchor/Anchor.type.js";
import type { HeadingProps } from "../../../../generic/atoms/typography/Heading/Heading.type.js";
import type { TextProps } from "../../../../generic/atoms/typography/Text/Text.type.js";
import type { BadgeProps } from "../../../../generic/atoms/feedback/Badge/Badge.type.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Featured tile payload (hero or grid cell on home). */
export type FeaturedMediaItem = {
  href: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  meta?: string;
  badgeLabel?: string;
};

export type FeaturedMediaCardSlots = {
  root?: React.ElementType;
  link?: React.ElementType;
  title?: React.ElementType;
  meta?: React.ElementType;
  badge?: React.ElementType;
};

/** Props for {@link FeaturedMediaCard}: large or small featured article/moto tile. */
export type FeaturedMediaCardOwnProps = {
  item: FeaturedMediaItem;
  size?: "hero" | "small";
  slots?: FeaturedMediaCardSlots;
  slotProps?: {
    root?: Partial<CardProps>;
    link?: AnchorProps;
    title?: HeadingProps;
    meta?: TextProps;
    badge?: BadgeProps;
  };
  className?: string;
  sx?: Sx;
};

export type FeaturedMediaCardProps = FeaturedMediaCardOwnProps;
