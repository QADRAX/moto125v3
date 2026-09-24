import type { CardProps } from "../../../../generic/atoms/surfaces/Card/Card.type.js";
import type { ImageProps } from "../../../../generic/atoms/media/Image/Image.type.js";
import type { HeadingProps } from "../../../../generic/atoms/typography/Heading/Heading.type.js";
import type { TextProps } from "../../../../generic/atoms/typography/Text/Text.type.js";
import type { AnchorProps } from "../../../../generic/atoms/actions/Anchor/Anchor.type.js";
import type { BadgeProps } from "../../../../generic/atoms/feedback/Badge/Badge.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type {
  CreateSlotsAndSlotProps,
  SlotComponentOf,
} from "../../../../../types/slots.js";
import type { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import type { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import type { Image } from "../../../../generic/atoms/media/Image/Image.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";

/** Normalized card payload for moto125 media tiles. */
export type MediaCardItem = {
  href: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  meta?: string;
  badgeLabel?: string;
};

type MediaCardSlotMap = {
  root: typeof Card;
  link: typeof CardActionArea;
  media: typeof Image;
  title: typeof Heading;
  meta: typeof Text;
  badge: typeof Badge;
};

export type MediaCardSlots = {
  [K in keyof MediaCardSlotMap]?: SlotComponentOf<MediaCardSlotMap[K]>;
};

/**
 * Props for {@link MediaCard}: linked card for articles, motos, or brands.
 */
export type MediaCardOwnProps = {
  item: MediaCardItem;
  variant?: "elevation" | "outlined" | "flat";
  layout?: "media" | "logo";
  size?: "small" | "medium" | "large";
  slots?: MediaCardSlots;
  slotProps?: {
    root?: Partial<CardProps>;
    link?: AnchorProps;
    media?: ImageProps;
    title?: HeadingProps;
    meta?: TextProps;
    badge?: BadgeProps;
  };
  className?: string;
  sx?: Sx;
};

export type MediaCardProps = MediaCardOwnProps &
  CreateSlotsAndSlotProps<MediaCardSlotMap>;
