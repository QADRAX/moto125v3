import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const featuredMediaCardSlotComponents = {
  root: Card,
  link: CardActionArea,
  title: Heading,
  meta: Text,
  badge: Badge,
} as const;

export type FeaturedMediaCardSlotMap = typeof featuredMediaCardSlotComponents;

export const featuredMediaCardSlotPropsDefaults = {
  root: { variant: "outlined" as const },
} satisfies SlotPropsOf<FeaturedMediaCardSlotMap>;

export const featuredMediaCardStyles = {
  slots: featuredMediaCardSlotComponents,
  slotProps: featuredMediaCardSlotPropsDefaults,
} as const satisfies SlotStyleConfig<FeaturedMediaCardSlotMap>;
