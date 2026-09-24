import type { CardProps } from "../../../../generic/atoms/surfaces/Card/Card.type.js";
import type { AnchorProps } from "../../../../generic/atoms/actions/Anchor/Anchor.type.js";
import type { HeadingProps } from "../../../../generic/atoms/typography/Heading/Heading.type.js";
import type { TextProps } from "../../../../generic/atoms/typography/Text/Text.type.js";
import type { BadgeProps } from "../../../../generic/atoms/feedback/Badge/Badge.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type {
  CreateSlotsAndSlotProps,
  SlotComponentOf,
} from "../../../../../types/slots.js";
import type { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import type { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import type { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";

/** Featured tile payload (hero or grid cell on home). */
export type FeaturedMediaItem = {
  href: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  meta?: string;
  badgeLabel?: string;
};

type FeaturedMediaCardSlotMap = {
  root: typeof Card;
  link: typeof CardActionArea;
  title: typeof Heading;
  meta: typeof Text;
  badge: typeof Badge;
};

export type FeaturedMediaCardSlots = {
  [K in keyof FeaturedMediaCardSlotMap]?: SlotComponentOf<
    FeaturedMediaCardSlotMap[K]
  >;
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

export type FeaturedMediaCardProps = FeaturedMediaCardOwnProps &
  CreateSlotsAndSlotProps<FeaturedMediaCardSlotMap>;
