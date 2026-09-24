import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { BoxProps } from "../../../generic/atoms/Box/Box.type.js";
import type { ImageProps } from "../../../generic/atoms/Image/Image.type.js";
import type { HeadingProps } from "../../../generic/atoms/Heading/Heading.type.js";
import type { TextProps } from "../../../generic/atoms/Text/Text.type.js";
import type { AnchorProps } from "../../../generic/atoms/Anchor/Anchor.type.js";
import type { mediaCardVariants } from "./MediaCard.util.js";

export type MediaCardItem = {
  href: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  meta?: string;
  badgeLabel?: string;
};

export type MediaCardSlots = {
  root?: React.ElementType;
  link?: React.ElementType;
  media?: React.ElementType;
  title?: React.ElementType;
  meta?: React.ElementType;
  badge?: React.ElementType;
};

export type MediaCardClasses = {
  root?: string;
  link?: string;
  media?: string;
  title?: string;
  meta?: string;
  badge?: string;
};

export type MediaCardOwnProps = VariantProps<typeof mediaCardVariants> & {
  item: MediaCardItem;
  slots?: MediaCardSlots;
  slotProps?: {
    root?: BoxProps;
    link?: AnchorProps;
    media?: ImageProps;
    title?: HeadingProps;
    meta?: TextProps;
    badge?: BoxProps;
  };
  classes?: MediaCardClasses;
  className?: string;
};

export type MediaCardProps = MediaCardOwnProps;
