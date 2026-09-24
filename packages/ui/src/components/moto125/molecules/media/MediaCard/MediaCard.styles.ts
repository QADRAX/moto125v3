import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const mediaCardSlotComponents = {
  root: Card,
  link: CardActionArea,
  media: Image,
  title: Heading,
  meta: Text,
  badge: Badge,
} as const;

export type MediaCardSlotMap = typeof mediaCardSlotComponents;

export const mediaCardSlotPropsDefaults = {
  link: {
    sx: { display: "flex", flexDirection: "column", height: "full" },
  },
  badge: { sx: { position: "absolute" as const } },
} satisfies SlotPropsOf<MediaCardSlotMap>;

export const mediaCardStyles = {
  slots: mediaCardSlotComponents,
  slotProps: mediaCardSlotPropsDefaults,
} as const satisfies SlotStyleConfig<MediaCardSlotMap>;
